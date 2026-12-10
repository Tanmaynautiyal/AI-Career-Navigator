"""Shared Pydantic schema base classes and generic responses."""

from pydantic import BaseModel, ConfigDict


class SchemaBase(BaseModel):
    """Base schema with ORM attribute loading enabled."""

    model_config = ConfigDict(from_attributes=True)
