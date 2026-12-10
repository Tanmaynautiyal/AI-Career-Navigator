"""Resume, career profile, learning progress, and project bookmark ORM models."""

from typing import TYPE_CHECKING, Any

from sqlalchemy import Boolean, ForeignKey, JSON, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base, TimestampMixin

if TYPE_CHECKING:
    from app.models.user import User


class Resume(TimestampMixin, Base):
    """Uploaded resume document and extracted text/skills."""

    __tablename__ = "resumes"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    user_id: Mapped[int | None] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), index=True, nullable=True
    )
    filename: Mapped[str] = mapped_column(String(255), nullable=False)
    content_type: Mapped[str] = mapped_column(String(100), nullable=False)
    raw_text: Mapped[str] = mapped_column(Text, nullable=False)
    extracted_skills: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)

    user: Mapped["User | None"] = relationship(back_populates="resumes")


class CareerProfile(TimestampMixin, Base):
    """Generated career analysis and target role recommendations."""

    __tablename__ = "career_profiles"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    user_id: Mapped[int | None] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), index=True, nullable=True
    )
    target_role: Mapped[str] = mapped_column(String(150), nullable=False)
    current_skills: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    skill_gaps: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    recommendations: Mapped[dict[str, Any]] = mapped_column(JSON, default=dict, nullable=False)

    user: Mapped["User | None"] = relationship(back_populates="career_profiles")


class LearningProgress(TimestampMixin, Base):
    """Persisted skill completion state per user and target role."""

    __tablename__ = "learning_progress"
    __table_args__ = (
        UniqueConstraint("user_id", "target_role", "skill", name="uq_user_role_skill"),
    )

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False
    )
    target_role: Mapped[str] = mapped_column(String(150), nullable=False)
    skill: Mapped[str] = mapped_column(String(100), nullable=False)
    completed: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)

    user: Mapped["User"] = relationship(back_populates="learning_progress")


class ProjectBookmark(TimestampMixin, Base):
    """Saved practical project milestone for a user."""

    __tablename__ = "project_bookmarks"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False
    )
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    target_skill: Mapped[str] = mapped_column(String(100), nullable=False)
    target_role: Mapped[str] = mapped_column(String(150), nullable=False)
    status: Mapped[str] = mapped_column(String(32), default="planned", nullable=False)

    user: Mapped["User"] = relationship(back_populates="project_bookmarks")
