"""Shared FastAPI dependency providers."""

from fastapi import Depends
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.core.config import Settings, get_settings
from app.core.exceptions import UnauthorizedError
from app.core.security import decode_access_token
from app.db.session import get_db
from app.models.user import User
from app.services.ai_client import GeminiAIClient
from app.services.career_advisor import CareerAdvisorService
from app.services.document_parser import DocumentParserService
from app.services.skill_graph import SkillGraphService

_bearer_scheme = HTTPBearer(auto_error=False)


def get_document_parser() -> DocumentParserService:
    """Return a DocumentParserService instance."""
    return DocumentParserService()


def get_skill_graph_service() -> SkillGraphService:
    """Return a SkillGraphService instance."""
    return SkillGraphService()


def get_career_advisor_service(
    settings: Settings = Depends(get_settings),
    skill_graph: SkillGraphService = Depends(get_skill_graph_service),
) -> CareerAdvisorService:
    """Return a CareerAdvisorService wired with settings and SkillGraphService."""
    ai_client = GeminiAIClient(settings)
    return CareerAdvisorService(skill_graph=skill_graph, ai_client=ai_client)


def get_optional_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(_bearer_scheme),
    settings: Settings = Depends(get_settings),
    db: Session = Depends(get_db),
) -> User | None:
    """Return the authenticated User if a valid Bearer token is provided, else None."""
    if credentials is None:
        return None
    user_id = int(decode_access_token(credentials.credentials, settings.secret_key))
    user = db.get(User, user_id)
    if user is None:
        raise UnauthorizedError("User account not found.")
    return user


def get_current_user(user: User | None = Depends(get_optional_user)) -> User:
    """Require an authenticated User."""
    if user is None:
        raise UnauthorizedError()
    return user
