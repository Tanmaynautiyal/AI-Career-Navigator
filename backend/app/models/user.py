"""User ORM model."""

from typing import TYPE_CHECKING

from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base, TimestampMixin

if TYPE_CHECKING:
    from app.models.career import CareerProfile, LearningProgress, ProjectBookmark, Resume


class User(TimestampMixin, Base):
    """Registered platform user."""

    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    full_name: Mapped[str] = mapped_column(String(150), nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    current_role: Mapped[str | None] = mapped_column(String(150), nullable=True)

    resumes: Mapped[list["Resume"]] = relationship(
        back_populates="user", cascade="all, delete-orphan"
    )
    career_profiles: Mapped[list["CareerProfile"]] = relationship(
        back_populates="user", cascade="all, delete-orphan"
    )
    learning_progress: Mapped[list["LearningProgress"]] = relationship(
        back_populates="user", cascade="all, delete-orphan"
    )
    project_bookmarks: Mapped[list["ProjectBookmark"]] = relationship(
        back_populates="user", cascade="all, delete-orphan"
    )
