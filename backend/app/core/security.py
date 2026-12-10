"""Password hashing, signed bearer tokens, and sliding-window rate limiting."""

import base64
from collections import defaultdict, deque
import hashlib
import hmac
import json
import os
import time

from fastapi import Request

from app.core.exceptions import RateLimitError, UnauthorizedError


def hash_password(password: str) -> str:
    """Hash a password using scrypt with a random 16-byte salt."""
    salt = os.urandom(16)
    derived = hashlib.scrypt(password.encode("utf-8"), salt=salt, n=2**14, r=8, p=1)
    return f"{base64.b64encode(salt).decode()}${base64.b64encode(derived).decode()}"


def verify_password(password: str, stored_hash: str) -> bool:
    """Verify a plaintext password against a stored scrypt hash."""
    try:
        salt_b64, hash_b64 = stored_hash.split("$", 1)
        salt = base64.b64decode(salt_b64)
        expected = base64.b64decode(hash_b64)
    except Exception:
        return False
    derived = hashlib.scrypt(password.encode("utf-8"), salt=salt, n=2**14, r=8, p=1)
    return hmac.compare_digest(derived, expected)


def _b64url_encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def _b64url_decode(data: str) -> bytes:
    padding = "=" * (-len(data) % 4)
    return base64.urlsafe_b64decode(data + padding)


def create_access_token(*, subject: str, secret_key: str, expires_minutes: int) -> str:
    """Create an HMAC-SHA256 signed bearer token."""
    header = _b64url_encode(json.dumps({"alg": "HS256", "typ": "JWT"}).encode())
    payload = _b64url_encode(
        json.dumps({"sub": subject, "exp": int(time.time()) + expires_minutes * 60}).encode()
    )
    signing_input = f"{header}.{payload}".encode("ascii")
    signature = hmac.new(secret_key.encode("utf-8"), signing_input, hashlib.sha256).digest()
    return f"{header}.{payload}.{_b64url_encode(signature)}"


def decode_access_token(token: str, secret_key: str) -> str:
    """Validate token signature and expiration, returning the subject string."""
    parts = token.split(".")
    if len(parts) != 3:
        raise UnauthorizedError("Invalid authentication token.")
    header, payload, sig = parts
    signing_input = f"{header}.{payload}".encode("ascii")
    expected_sig = hmac.new(secret_key.encode("utf-8"), signing_input, hashlib.sha256).digest()
    try:
        actual_sig = _b64url_decode(sig)
    except Exception as exc:
        raise UnauthorizedError("Invalid authentication token.") from exc

    if not hmac.compare_digest(actual_sig, expected_sig):
        raise UnauthorizedError("Invalid authentication token.")

    try:
        data = json.loads(_b64url_decode(payload).decode("utf-8"))
    except Exception as exc:
        raise UnauthorizedError("Malformed token payload.") from exc

    if int(data.get("exp", 0)) < int(time.time()):
        raise UnauthorizedError("Authentication token has expired.")

    subject = data.get("sub")
    if not isinstance(subject, str) or not subject:
        raise UnauthorizedError("Invalid token subject.")
    return subject


class RateLimiter:
    """In-memory sliding-window rate limiter per client IP and route."""

    def __init__(self, max_requests: int = 30, window_seconds: int = 60) -> None:
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._buckets: dict[str, deque[float]] = defaultdict(deque)

    def __call__(self, request: Request) -> None:
        client_ip = request.client.host if request.client else "unknown"
        key = f"{client_ip}:{request.url.path}"
        now = time.monotonic()
        bucket = self._buckets[key]
        while bucket and now - bucket[0] > self.window_seconds:
            bucket.popleft()
        if len(bucket) >= self.max_requests:
            raise RateLimitError()
        bucket.append(now)
