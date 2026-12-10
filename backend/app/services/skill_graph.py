"""NetworkX-powered deterministic skill-gap and prerequisite-graph analyzer."""

from dataclasses import dataclass

import networkx as nx

from app.services.role_catalog import find_career_role
from app.utils.text import normalize_skills

_DEFAULT_REQUIREMENTS: tuple[str, ...] = (
    "python",
    "sql",
    "git",
    "docker",
    "system design",
)

_SKILL_PREREQUISITES: tuple[tuple[str, str], ...] = (
    ("python", "fastapi"),
    ("python", "machine learning"),
    ("machine learning", "deep learning"),
    ("machine learning", "pytorch"),
    ("machine learning", "nlp"),
    ("sql", "postgresql"),
    ("git", "ci/cd"),
    ("docker", "kubernetes"),
    ("docker", "system design"),
    ("typescript", "react"),
)


@dataclass(frozen=True)
class SkillGapAnalysis:
    """Result of comparing normalized user skills against a target role."""

    target_role: str
    matched_skills: list[str]
    missing_skills: list[str]
    readiness_score: float
    learning_path: list[str]


class SkillGraphService:
    """Analyzes skill gaps deterministically and orders missing skills by prerequisites."""

    def __init__(self) -> None:
        self._graph = nx.DiGraph()
        self._graph.add_edges_from(_SKILL_PREREQUISITES)

    def analyze_gap(self, current_skills: list[str], target_role: str) -> SkillGapAnalysis:
        """Compute matched/missing skills, readiness score, and ordered learning path."""
        normalized_current = set(normalize_skills(current_skills))
        role = find_career_role(target_role)
        required = list(role.required_skills) if role else list(_DEFAULT_REQUIREMENTS)
        resolved_title = role.title if role else target_role.strip()

        matched = [skill for skill in required if skill in normalized_current]
        missing = [skill for skill in required if skill not in normalized_current]
        readiness = round((len(matched) / len(required)) * 100.0, 2) if required else 100.0
        learning_path = self._order_learning_path(missing)

        return SkillGapAnalysis(
            target_role=resolved_title,
            matched_skills=matched,
            missing_skills=missing,
            readiness_score=readiness,
            learning_path=learning_path,
        )

    def _order_learning_path(self, missing_skills: list[str]) -> list[str]:
        """Order missing skills respecting prerequisite edges when present."""
        missing_set = set(missing_skills)
        subgraph = self._graph.subgraph(missing_set).copy()
        for skill in missing_skills:
            if skill not in subgraph:
                subgraph.add_node(skill)

        ordered = list(nx.topological_sort(subgraph))
        priority = {skill: idx for idx, skill in enumerate(missing_skills)}
        return sorted(
            ordered,
            key=lambda s: (len(nx.ancestors(subgraph, s)), priority.get(s, 0)),
        )
