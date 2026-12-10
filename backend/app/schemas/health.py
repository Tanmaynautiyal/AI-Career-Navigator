"""Health and readiness check response schemas."""

from pydantic import BaseModel


class HealthResponse(BaseModel):
    """Service health status payload."""

    status: str
    app_name: str
    environment: str


class ReadinessResponse(BaseModel):
    """Database and AI readiness status payload."""

    status: str
    database_connected: bool
    database_dialect: str
    gemini_configured: bool
