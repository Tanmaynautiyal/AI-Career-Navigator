"""Resume upload, parsing, and access-controlled history endpoints."""

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import get_document_parser, get_optional_user
from app.core.config import Settings, get_settings
from app.core.exceptions import ForbiddenError, NotFoundError
from app.core.security import RateLimiter
from app.db.session import get_db
from app.models.career import Resume
from app.models.user import User
from app.repositories.career import ResumeRepository
from app.schemas.auth import MessageResponse
from app.schemas.resume import ResumeParseResponse, ResumeSummary
from app.services.document_parser import DocumentParserService

router = APIRouter(prefix="/resumes", tags=["Resumes"])
_upload_rate_limit = RateLimiter(max_requests=30, window_seconds=60)


@router.post(
    "/parse",
    response_model=ResumeParseResponse,
    dependencies=[Depends(_upload_rate_limit)],
    summary="Parse and store an uploaded resume (PDF, DOCX, or TXT)",
)
async def parse_resume(
    file: UploadFile = File(...),
    settings: Settings = Depends(get_settings),
    parser: DocumentParserService = Depends(get_document_parser),
    current_user: User | None = Depends(get_optional_user),
    db: Session = Depends(get_db),
) -> ResumeParseResponse:
    """Validate, extract text and skills, and persist the parsed resume."""
    data = await file.read()
    max_bytes = settings.max_upload_size_mb * 1024 * 1024
    if len(data) > max_bytes:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"File exceeds maximum allowed size of {settings.max_upload_size_mb} MB.",
        )

    filename = file.filename or "resume.txt"
    text = parser.extract_text(filename, data)
    skills = parser.extract_skills(text)
    categorized = parser.categorize_skills(skills)

    repo = ResumeRepository(db)
    record = repo.create(
        Resume(
            user_id=current_user.id if current_user else None,
            filename=filename,
            content_type=file.content_type or "application/octet-stream",
            raw_text=text,
            extracted_skills=skills,
        )
    )

    return ResumeParseResponse(
        id=record.id,
        filename=record.filename,
        character_count=len(text),
        extracted_skills=skills,
        categorized_skills=categorized,
        preview=text[:400],
        created_at=record.created_at,
    )


@router.get("", response_model=list[ResumeSummary], summary="List parsed resumes")
def list_resumes(
    current_user: User | None = Depends(get_optional_user),
    db: Session = Depends(get_db),
) -> list[ResumeSummary]:
    """Return stored resumes scoped to the authenticated user (or anonymous uploads)."""
    owner_id = current_user.id if current_user else None
    stmt = select(Resume).where(Resume.user_id == owner_id).order_by(Resume.id.desc()).limit(50)
    records = list(db.scalars(stmt).all())
    return [ResumeSummary.model_validate(item) for item in records]


@router.get("/{resume_id}", response_model=ResumeParseResponse, summary="Get a parsed resume")
def get_resume(
    resume_id: int,
    parser: DocumentParserService = Depends(get_document_parser),
    current_user: User | None = Depends(get_optional_user),
    db: Session = Depends(get_db),
) -> ResumeParseResponse:
    """Retrieve a single parsed resume by ID, enforcing ownership checks."""
    record = ResumeRepository(db).get(resume_id)
    if record is None:
        raise NotFoundError("Resume", resume_id)
    if record.user_id is not None and (current_user is None or record.user_id != current_user.id):
        raise ForbiddenError("You do not have access to this resume.")
    return ResumeParseResponse(
        id=record.id,
        filename=record.filename,
        character_count=len(record.raw_text),
        extracted_skills=record.extracted_skills,
        categorized_skills=parser.categorize_skills(record.extracted_skills),
        preview=record.raw_text[:400],
        created_at=record.created_at,
    )


@router.delete(
    "/{resume_id}",
    response_model=MessageResponse,
    summary="Delete a parsed resume",
)
def delete_resume(
    resume_id: int,
    current_user: User | None = Depends(get_optional_user),
    db: Session = Depends(get_db),
) -> MessageResponse:
    """Delete a resume by ID after enforcing ownership checks."""
    repo = ResumeRepository(db)
    record = repo.get(resume_id)
    if record is None:
        raise NotFoundError("Resume", resume_id)
    if record.user_id is not None and (current_user is None or record.user_id != current_user.id):
        raise ForbiddenError("You do not have permission to delete this resume.")
    repo.delete(record)
    return MessageResponse(message="Resume deleted successfully.")
