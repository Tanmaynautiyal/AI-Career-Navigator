"""Structured career-role dataset loader."""

from dataclasses import dataclass
from functools import lru_cache
import json
from pathlib import Path

_DATASET_PATH = Path(__file__).resolve().parent.parent / "data" / "career_roles.json"


@dataclass(frozen=True)
class CareerRoleDefinition:
    """Immutable definition of a documented career role."""

    slug: str
    title: str
    category: str
    summary: str
    required_skills: tuple[str, ...]
    optional_skills: tuple[str, ...]


@lru_cache(maxsize=1)
def load_career_roles() -> tuple[CareerRoleDefinition, ...]:
    """Load and cache career role definitions from JSON dataset."""
    raw = json.loads(_DATASET_PATH.read_text(encoding="utf-8"))
    return tuple(
        CareerRoleDefinition(
            slug=item["slug"],
            title=item["title"],
            category=item["category"],
            summary=item["summary"],
            required_skills=tuple(item["required_skills"]),
            optional_skills=tuple(item.get("optional_skills", [])),
        )
        for item in raw
    )


def find_career_role(target_role: str) -> CareerRoleDefinition | None:
    """Find a role by title or slug (case-insensitive)."""
    key = target_role.strip().lower()
    for role in load_career_roles():
        if role.title.lower() == key or role.slug.lower() == key:
            return role
    return None
