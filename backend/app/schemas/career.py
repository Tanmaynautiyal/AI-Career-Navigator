"""Career analysis, skill-gap, and roadmap schemas."""

from datetime import datetime

from pydantic import BaseModel, Field

from app.schemas.common import SchemaBase


class CareerRoleInfo(BaseModel):
    """Documented target career role and its required skills."""

    slug: str
    title: str
    category: str
    summary: str
    required_skills: list[str]
    optional_skills: list[str] = Field(default_factory=list)


class ProjectRecommendation(BaseModel):
    """Practical project recommendation tied to a specific skill gap."""

    title: str
    target_skill: str
    description: str


class SkillGapRequest(BaseModel):
    """Request payload for skill-gap and career path analysis."""

    current_skills: list[str] = Field(..., min_length=1, description="User's existing skills")
    target_role: str = Field(..., min_length=2, max_length=150, description="Desired role title")
    experience_years: float = Field(default=0.0, ge=0.0, le=60.0)
    ai_consent: bool = Field(
        default=False,
        description="Explicit user consent before calling external AI services.",
    )


class CareerPathRecommendation(SchemaBase):
    """Structured career transition analysis response."""

    id: int | None = None
    target_role: str
    matched_skills: list[str]
    missing_skills: list[str]
    readiness_score: float = Field(..., ge=0.0, le=100.0)
    learning_path: list[str]
    advisory_source: str = "rule_based_fallback"
    ai_guidance: str | None = None
    roadmap_steps: list[str] = Field(default_factory=list)
    recommended_projects: list[ProjectRecommendation] = Field(default_factory=list)
    created_at: datetime | None = None


class CareerHistoryItem(SchemaBase):
    """Saved career analysis history record."""

    id: int
    target_role: str
    current_skills: list[str]
    skill_gaps: list[str]
    readiness_score: float
    created_at: datetime


class LearningProgressUpsert(BaseModel):
    """Upsert payload for skill completion tracking."""

    target_role: str = Field(..., min_length=2, max_length=150)
    skill: str = Field(..., min_length=1, max_length=100)
    completed: bool


class LearningProgressItem(SchemaBase):
    """Persisted learning progress record."""

    id: int
    target_role: str
    skill: str
    completed: bool
    updated_at: datetime


class ProjectBookmarkCreate(BaseModel):
    """Create a project bookmark."""

    title: str = Field(..., min_length=2, max_length=200)
    target_skill: str = Field(..., min_length=1, max_length=100)
    target_role: str = Field(..., min_length=2, max_length=150)


class ProjectBookmarkUpdate(BaseModel):
    """Update project bookmark status."""

    status: str = Field(..., pattern="^(planned|in_progress|completed)$")


class ProjectBookmarkItem(SchemaBase):
    """Persisted project bookmark record."""

    id: int
    title: str
    target_skill: str
    target_role: str
    status: str
    created_at: datetime


class LearningResourceItem(BaseModel):
    """Curated learning resource item."""

    title: str
    skill: str
    url: str
    type: str
