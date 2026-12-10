"""Resume upload, parsing, and persistence schemas."""

from datetime import datetime

from app.schemas.common import SchemaBase


class ResumeParseResponse(SchemaBase):
    """Result of parsing and storing an uploaded resume document."""

    id: int
    filename: str
    character_count: int
    extracted_skills: list[str]
    categorized_skills: dict[str, list[str]]
    preview: str
    created_at: datetime


class ResumeSummary(SchemaBase):
    """Lightweight resume history item."""

    id: int
    filename: str
    extracted_skills: list[str]
    created_at: datetime
