"""Health and database/AI readiness check endpoints."""

from fastapi import APIRouter, Depends
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.core.config import Settings, get_settings
from app.db.session import engine, get_db
from app.schemas.health import HealthResponse, ReadinessResponse

router = APIRouter(prefix="/health", tags=["Health"])


@router.get("", response_model=HealthResponse, summary="Service health check")
def health_check(settings: Settings = Depends(get_settings)) -> HealthResponse:
    """Return current service status and environment metadata."""
    return HealthResponse(
        status="ok",
        app_name=settings.app_name,
        environment=settings.app_env,
    )


@router.get("/ready", response_model=ReadinessResponse, summary="Database & AI readiness check")
def readiness_check(
    settings: Settings = Depends(get_settings),
    db: Session = Depends(get_db),
) -> ReadinessResponse:
    """Verify live database connectivity and Gemini API key presence."""
    db_ok = False
    try:
        db.execute(text("SELECT 1"))
        db_ok = True
    except Exception:
        db_ok = False

    return ReadinessResponse(
        status="ready" if db_ok else "degraded",
        database_connected=db_ok,
        database_dialect=engine.dialect.name,
        gemini_configured=bool(settings.gemini_api_key.strip()),
    )
