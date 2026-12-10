"""Text normalization, skill aliasing, and untrusted-input sanitization helpers."""

import re

SKILL_ALIASES: dict[str, str] = {
    "postgres": "postgresql",
    "psql": "postgresql",
    "reactjs": "react",
    "react.js": "react",
    "ts": "typescript",
    "js": "javascript",
    "node": "node.js",
    "nodejs": "node.js",
    "k8s": "kubernetes",
    "ml": "machine learning",
    "dl": "deep learning",
    "github actions": "ci/cd",
    "gitlab ci": "ci/cd",
    "py": "python",
}


def normalize_skill(skill: str) -> str:
    """Normalize a skill string and resolve common aliases."""
    cleaned = re.sub(r"\s+", " ", skill.strip().lower())
    return SKILL_ALIASES.get(cleaned, cleaned)


def normalize_skills(skills: list[str]) -> list[str]:
    """Deduplicate and normalize a list of skills while preserving order."""
    seen: set[str] = set()
    result: list[str] = []
    for raw in skills:
        cleaned = normalize_skill(raw)
        if cleaned and cleaned not in seen:
            seen.add(cleaned)
            result.append(cleaned)
    return result


def sanitize_untrusted_text(text: str, max_chars: int = 20000) -> str:
    """Strip control characters and bound untrusted document text length."""
    cleaned = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]", "", text)
    return cleaned.strip()[:max_chars]
