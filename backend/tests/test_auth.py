"""Authentication, password hashing, and document ownership security tests."""

from fastapi.testclient import TestClient


def test_register_login_and_me(client: TestClient) -> None:
    reg_resp = client.post(
        "/api/v1/auth/register",
        json={
            "email": "student@example.com",
            "full_name": "Alex Rivera",
            "password": "StrongPassword123",
        },
    )
    assert reg_resp.status_code == 201
    token = reg_resp.json()["access_token"]
    assert reg_resp.json()["user"]["email"] == "student@example.com"

    me_resp = client.get(
        "/api/v1/auth/me",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert me_resp.status_code == 200
    assert me_resp.json()["full_name"] == "Alex Rivera"

    login_resp = client.post(
        "/api/v1/auth/login",
        json={"email": "student@example.com", "password": "StrongPassword123"},
    )
    assert login_resp.status_code == 200
    assert "access_token" in login_resp.json()


def test_private_resume_blocks_unauthorized_access(client: TestClient) -> None:
    reg1 = client.post(
        "/api/v1/auth/register",
        json={
            "email": "owner@example.com",
            "full_name": "Owner User",
            "password": "Password1234",
        },
    )
    token1 = reg1.json()["access_token"]

    upload_resp = client.post(
        "/api/v1/resumes/parse",
        headers={"Authorization": f"Bearer {token1}"},
        files={"file": ("private.txt", b"Python FastAPI SQL", "text/plain")},
    )
    assert upload_resp.status_code == 200
    resume_id = upload_resp.json()["id"]

    # Anonymous access to a user-owned resume must be forbidden (403).
    anon_resp = client.get(f"/api/v1/resumes/{resume_id}")
    assert anon_resp.status_code == 403

    # Owner access succeeds.
    owner_resp = client.get(
        f"/api/v1/resumes/{resume_id}",
        headers={"Authorization": f"Bearer {token1}"},
    )
    assert owner_resp.status_code == 200
