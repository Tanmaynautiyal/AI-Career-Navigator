"""Career path, role catalog, skill-gap, progress, and project endpoints."""

from fastapi import APIRouter, Depends, Query, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import get_career_advisor_service, get_current_user, get_optional_user
from app.core.exceptions import ForbiddenError, NotFoundError
from app.core.security import RateLimiter
from app.db.session import get_db
from app.models.career import CareerProfile, LearningProgress, ProjectBookmark
from app.models.user import User
from app.repositories.career import CareerProfileRepository
from app.schemas.auth import MessageResponse
from app.schemas.career import (
    CareerHistoryItem,
    CareerPathRecommendation,
    CareerRoleInfo,
    LearningProgressItem,
    LearningProgressUpsert,
    LearningResourceItem,
    ProjectBookmarkCreate,
    ProjectBookmarkItem,
    ProjectBookmarkUpdate,
    SkillGapRequest,
)
from app.services.career_advisor import CareerAdvisorService
from app.services.role_catalog import find_career_role, load_career_roles

router = APIRouter(prefix="/career", tags=["Career"])
_analyze_rate_limit = RateLimiter(max_requests=30, window_seconds=60)

_RESOURCES: tuple[LearningResourceItem, ...] = (
    LearningResourceItem(
        title="Python Official Tutorial",
        skill="python",
        url="https://docs.python.org/3/tutorial/",
        type="Documentation",
    ),
    LearningResourceItem(
        title="FastAPI Official Documentation",
        skill="fastapi",
        url="https://fastapi.tiangolo.com/",
        type="Documentation",
    ),
    LearningResourceItem(
        title="SQLAlchemy 2.0 Tutorial",
        skill="sql",
        url="https://docs.sqlalchemy.org/en/20/tutorial/",
        type="Guide",
    ),
    LearningResourceItem(
        title="PostgreSQL Official Docs",
        skill="postgresql",
        url="https://www.postgresql.org/docs/",
        type="Documentation",
    ),
    LearningResourceItem(
        title="Docker Getting Started",
        skill="docker",
        url="https://docs.docker.com/get-started/",
        type="Tutorial",
    ),
    LearningResourceItem(
        title="Kubernetes Basics",
        skill="kubernetes",
        url="https://kubernetes.io/docs/tutorials/kubernetes-basics/",
        type="Tutorial",
    ),
    LearningResourceItem(
        title="PyTorch Tutorials",
        skill="pytorch",
        url="https://pytorch.org/tutorials/",
        type="Hands-on",
    ),
    LearningResourceItem(
        title="React Official Docs",
        skill="react",
        url="https://react.dev/learn",
        type="Documentation",
    ),
    LearningResourceItem(
        title="TypeScript Handbook",
        skill="typescript",
        url="https://www.typescriptlang.org/docs/handbook/intro.html",
        type="Guide",
    ),
    LearningResourceItem(
        title="System Design Primer",
        skill="system design",
        url="https://github.com/donnemartin/system-design-primer",
        type="Reference",
    ),
)


@router.get("/roles", response_model=list[CareerRoleInfo], summary="List documented career roles")
def list_career_roles(
    category: str | None = Query(default=None),
    q: str | None = Query(default=None),
) -> list[CareerRoleInfo]:
    """Return documented career roles with optional category and search filtering."""
    roles = load_career_roles()
    result: list[CareerRoleInfo] = []
    for role in roles:
        if category and role.category.lower() != category.strip().lower():
            continue
        if q:
            needle = q.strip().lower()
            haystack = f"{role.title} {role.category} {' '.join(role.required_skills)}".lower()
            if needle not in haystack:
                continue
        result.append(
            CareerRoleInfo(
                slug=role.slug,
                title=role.title,
                category=role.category,
                summary=role.summary,
                required_skills=list(role.required_skills),
                optional_skills=list(role.optional_skills),
            )
        )
    return result


@router.get("/roles/{slug}", response_model=CareerRoleInfo, summary="Get career role by slug")
def get_career_role(slug: str) -> CareerRoleInfo:
    """Return a single documented career role."""
    role = find_career_role(slug)
    if role is None:
        raise NotFoundError("CareerRole", slug)
    return CareerRoleInfo(
        slug=role.slug,
        title=role.title,
        category=role.category,
        summary=role.summary,
        required_skills=list(role.required_skills),
        optional_skills=list(role.optional_skills),
    )


@router.post(
    "/analyze",
    response_model=CareerPathRecommendation,
    dependencies=[Depends(_analyze_rate_limit)],
    summary="Analyze skill gaps, recommend a learning path, and save history",
)
def analyze_career_path(
    payload: SkillGapRequest,
    advisor: CareerAdvisorService = Depends(get_career_advisor_service),
    current_user: User | None = Depends(get_optional_user),
    db: Session = Depends(get_db),
) -> CareerPathRecommendation:
    """Evaluate user skills against a target role, persist result, and return roadmap."""
    recommendation = advisor.recommend_path(payload)

    record = CareerProfileRepository(db).create(
        CareerProfile(
            user_id=current_user.id if current_user else None,
            target_role=recommendation.target_role,
            current_skills=recommendation.matched_skills,
            skill_gaps=recommendation.missing_skills,
            recommendations={
                "readiness_score": recommendation.readiness_score,
                "learning_path": recommendation.learning_path,
                "advisory_source": recommendation.advisory_source,
                "ai_guidance": recommendation.ai_guidance,
                "roadmap_steps": recommendation.roadmap_steps,
                "recommended_projects": [
                    p.model_dump() for p in recommendation.recommended_projects
                ],
            },
        )
    )

    return recommendation.model_copy(
        update={"id": record.id, "created_at": record.created_at}
    )


@router.get("/history", response_model=list[CareerHistoryItem], summary="List saved career analyses")
def list_career_history(
    current_user: User | None = Depends(get_optional_user),
    db: Session = Depends(get_db),
) -> list[CareerHistoryItem]:
    """Return saved career analysis history scoped to the current user."""
    owner_id = current_user.id if current_user else None
    stmt = (
        select(CareerProfile)
        .where(CareerProfile.user_id == owner_id)
        .order_by(CareerProfile.id.desc())
        .limit(50)
    )
    records = list(db.scalars(stmt).all())
    return [
        CareerHistoryItem(
            id=item.id,
            target_role=item.target_role,
            current_skills=item.current_skills,
            skill_gaps=item.skill_gaps,
            readiness_score=float(item.recommendations.get("readiness_score", 0.0)),
            created_at=item.created_at,
        )
        for item in records
    ]


@router.get(
    "/history/{analysis_id}",
    response_model=CareerHistoryItem,
    summary="Get saved career analysis by ID",
)
def get_career_history_item(
    analysis_id: int,
    current_user: User | None = Depends(get_optional_user),
    db: Session = Depends(get_db),
) -> CareerHistoryItem:
    """Retrieve a single career analysis with ownership enforcement."""
    item = CareerProfileRepository(db).get(analysis_id)
    if item is None:
        raise NotFoundError("CareerProfile", analysis_id)
    if item.user_id is not None and (current_user is None or item.user_id != current_user.id):
        raise ForbiddenError("You do not have access to this analysis.")
    return CareerHistoryItem(
        id=item.id,
        target_role=item.target_role,
        current_skills=item.current_skills,
        skill_gaps=item.skill_gaps,
        readiness_score=float(item.recommendations.get("readiness_score", 0.0)),
        created_at=item.created_at,
    )


@router.delete(
    "/history/{analysis_id}",
    response_model=MessageResponse,
    summary="Delete a saved career analysis",
)
def delete_career_history_item(
    analysis_id: int,
    current_user: User | None = Depends(get_optional_user),
    db: Session = Depends(get_db),
) -> MessageResponse:
    """Delete a saved career analysis after ownership verification."""
    repo = CareerProfileRepository(db)
    item = repo.get(analysis_id)
    if item is None:
        raise NotFoundError("CareerProfile", analysis_id)
    if item.user_id is not None and (current_user is None or item.user_id != current_user.id):
        raise ForbiddenError("You do not have permission to delete this analysis.")
    repo.delete(item)
    return MessageResponse(message="Career analysis deleted successfully.")


@router.get(
    "/progress",
    response_model=list[LearningProgressItem],
    summary="List authenticated user's learning progress",
)
def list_learning_progress(
    target_role: str | None = Query(default=None),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> list[LearningProgressItem]:
    """Return tracked skill progress for the authenticated user."""
    stmt = select(LearningProgress).where(LearningProgress.user_id == current_user.id)
    if target_role:
        stmt = stmt.where(LearningProgress.target_role == target_role.strip())
    records = list(db.scalars(stmt.order_by(LearningProgress.updated_at.desc())).all())
    return [LearningProgressItem.model_validate(item) for item in records]


@router.put(
    "/progress",
    response_model=LearningProgressItem,
    summary="Upsert skill completion progress",
)
def upsert_learning_progress(
    payload: LearningProgressUpsert,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> LearningProgressItem:
    """Create or update a skill completion record for the authenticated user."""
    role = payload.target_role.strip()
    skill = payload.skill.strip().lower()
    existing = db.scalar(
        select(LearningProgress).where(
            LearningProgress.user_id == current_user.id,
            LearningProgress.target_role == role,
            LearningProgress.skill == skill,
        )
    )
    if existing is None:
        existing = LearningProgress(
            user_id=current_user.id,
            target_role=role,
            skill=skill,
            completed=payload.completed,
        )
        db.add(existing)
    else:
        existing.completed = payload.completed
    db.commit()
    db.refresh(existing)
    return LearningProgressItem.model_validate(existing)


@router.get(
    "/projects",
    response_model=list[ProjectBookmarkItem],
    summary="List saved project bookmarks",
)
def list_project_bookmarks(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> list[ProjectBookmarkItem]:
    """Return bookmarked projects for the authenticated user."""
    stmt = (
        select(ProjectBookmark)
        .where(ProjectBookmark.user_id == current_user.id)
        .order_by(ProjectBookmark.id.desc())
    )
    return [ProjectBookmarkItem.model_validate(item) for item in db.scalars(stmt).all()]


@router.post(
    "/projects",
    response_model=ProjectBookmarkItem,
    status_code=status.HTTP_201_CREATED,
    summary="Bookmark a practical project",
)
def create_project_bookmark(
    payload: ProjectBookmarkCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> ProjectBookmarkItem:
    """Save a project bookmark for the authenticated user."""
    record = ProjectBookmark(
        user_id=current_user.id,
        title=payload.title.strip(),
        target_skill=payload.target_skill.strip().lower(),
        target_role=payload.target_role.strip(),
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return ProjectBookmarkItem.model_validate(record)


@router.patch(
    "/projects/{project_id}",
    response_model=ProjectBookmarkItem,
    summary="Update project bookmark status",
)
def update_project_bookmark(
    project_id: int,
    payload: ProjectBookmarkUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> ProjectBookmarkItem:
    """Update status of a bookmarked project owned by the user."""
    record = db.get(ProjectBookmark, project_id)
    if record is None:
        raise NotFoundError("ProjectBookmark", project_id)
    if record.user_id != current_user.id:
        raise ForbiddenError("You do not have permission to update this project.")
    record.status = payload.status
    db.commit()
    db.refresh(record)
    return ProjectBookmarkItem.model_validate(record)


@router.delete(
    "/projects/{project_id}",
    response_model=MessageResponse,
    summary="Delete a project bookmark",
)
def delete_project_bookmark(
    project_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> MessageResponse:
    """Delete a bookmarked project owned by the user."""
    record = db.get(ProjectBookmark, project_id)
    if record is None:
        raise NotFoundError("ProjectBookmark", project_id)
    if record.user_id != current_user.id:
        raise ForbiddenError("You do not have permission to delete this project.")
    db.delete(record)
    db.commit()
    return MessageResponse(message="Project bookmark deleted successfully.")


@router.get(
    "/resources",
    response_model=list[LearningResourceItem],
    summary="List curated learning resources",
)
def list_learning_resources(skill: str | None = Query(default=None)) -> list[LearningResourceItem]:
    """Return curated learning resources optionally filtered by skill."""
    if not skill:
        return list(_RESOURCES)
    needle = skill.strip().lower()
    return [item for item in _RESOURCES if item.skill == needle]
