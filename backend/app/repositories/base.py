"""Generic CRUD repository to eliminate data-access duplication."""

from typing import Generic, TypeVar

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.base import Base

ModelT = TypeVar("ModelT", bound=Base)


class BaseRepository(Generic[ModelT]):
    """Reusable SQLAlchemy CRUD repository for ORM models."""

    def __init__(self, model: type[ModelT], db: Session) -> None:
        self.model = model
        self.db = db

    def get(self, entity_id: int) -> ModelT | None:
        """Fetch a single entity by primary key."""
        return self.db.get(self.model, entity_id)

    def list(self, *, offset: int = 0, limit: int = 100) -> list[ModelT]:
        """Return a paginated list of entities."""
        stmt = select(self.model).offset(offset).limit(limit)
        return list(self.db.scalars(stmt).all())

    def create(self, entity: ModelT) -> ModelT:
        """Persist a new entity and refresh its state."""
        self.db.add(entity)
        self.db.commit()
        self.db.refresh(entity)
        return entity

    def delete(self, entity: ModelT) -> None:
        """Delete an existing entity."""
        self.db.delete(entity)
        self.db.commit()
