"""Auth request and response schemas."""

from pydantic import BaseModel, Field

from app.schemas.common import SchemaBase


class RegisterRequest(BaseModel):
    """User registration payload."""

    email: str = Field(..., min_length=5, max_length=255)
    full_name: str = Field(..., min_length=2, max_length=150)
    password: str = Field(..., min_length=8, max_length=128)


class LoginRequest(BaseModel):
    """User login payload."""

    email: str = Field(..., min_length=5, max_length=255)
    password: str = Field(..., min_length=1, max_length=128)


class ProfileUpdateRequest(BaseModel):
    """Profile update payload."""

    full_name: str | None = Field(default=None, min_length=2, max_length=150)
    current_role: str | None = Field(default=None, max_length=150)


class ChangePasswordRequest(BaseModel):
    """Authenticated password change payload."""

    current_password: str = Field(..., min_length=1, max_length=128)
    new_password: str = Field(..., min_length=8, max_length=128)


class MessageResponse(BaseModel):
    """Generic status message response."""

    message: str


class UserProfileResponse(SchemaBase):
    """Public user profile representation (never exposes hashed_password)."""

    id: int
    email: str
    full_name: str
    current_role: str | None = None


class TokenResponse(BaseModel):
    """Authentication token and user profile."""

    access_token: str
    token_type: str = "bearer"
    user: UserProfileResponse
