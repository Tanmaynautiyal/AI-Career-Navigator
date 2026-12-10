"""Repositories for Resume and CareerProfile persistence."""

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.career import CareerProfile, Resume
from app.repositories.base import BaseRepository


class ResumeRepository(BaseRepository[Resume]):
    """Data access for uploaded resumes."""

    def __init__(self, db: Session) -> None:
        super().__init__(Resume, db)

    def list_by_user(self, user_id: int) -> list[Resume]:
        """Return all resumes belonging to a user."""
        stmt = select(Resume).where(Resume.user_id == user_id)
        return list(self.db.scalars(stmt).all())


class CareerProfileRepository(BaseRepository[CareerProfile]):
    """Data access for generated career profiles."""

    def __init__(self, db: Session) -> None:
        super().__init__(CareerProfile, db)

    def list_by_user(self, user_id: int) -> list[CareerProfile]:
        """Return all career profiles belonging to a user."""
        stmt = select(CareerProfile).where(CareerProfile.user_id == user_id)
        return list(self.db.scalars(stmt).all())
