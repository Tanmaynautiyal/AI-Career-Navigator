"""Document validation, text extraction, and skill normalization for resumes."""

from collections.abc import Callable
from io import BytesIO
from pathlib import Path
import re

from docx import Document
import pymupdf

from app.core.exceptions import InvalidDocumentContentError, UnsupportedFileTypeError
from app.utils.text import SKILL_ALIASES, normalize_skill, sanitize_untrusted_text

SKILL_CATEGORIES: dict[str, tuple[str, ...]] = {
    "Languages": ("python", "typescript", "javascript", "sql", "java", "go"),
    "Frameworks & Libraries": ("fastapi", "react", "node.js", "pytorch", "tensorflow"),
    "Databases": ("postgresql", "sqlite", "redis", "mongodb"),
    "Cloud & DevOps": ("docker", "kubernetes", "aws", "gcp", "git", "ci/cd"),
    "AI & Data": ("machine learning", "deep learning", "nlp", "data analysis"),
    "Architecture": ("system design", "rest api", "testing"),
}

_ALL_CANONICAL_SKILLS: tuple[str, ...] = tuple(
    skill for skills in SKILL_CATEGORIES.values() for skill in skills
)


def _validate_pdf_signature(data: bytes) -> None:
    if not data.lstrip().startswith(b"%PDF-"):
        raise InvalidDocumentContentError("File content does not match a valid PDF header.")


def _validate_docx_signature(data: bytes) -> None:
    if not data.startswith(b"PK\x03\x04"):
        raise InvalidDocumentContentError("File content does not match a valid DOCX archive.")


def _extract_pdf(data: bytes) -> str:
    _validate_pdf_signature(data)
    try:
        with pymupdf.open(stream=data, filetype="pdf") as doc:
            return "\n".join(page.get_text("text") for page in doc)
    except Exception as exc:
        raise InvalidDocumentContentError(f"Unable to read PDF document: {exc}") from exc


def _extract_docx(data: bytes) -> str:
    _validate_docx_signature(data)
    try:
        document = Document(BytesIO(data))
        return "\n".join(p.text for p in document.paragraphs if p.text.strip())
    except Exception as exc:
        raise InvalidDocumentContentError(f"Unable to read DOCX document: {exc}") from exc


def _extract_txt(data: bytes) -> str:
    if b"\x00" in data:
        raise InvalidDocumentContentError("Plain-text resume appears to contain binary data.")
    return data.decode("utf-8", errors="replace")


_EXTRACTORS: dict[str, Callable[[bytes], str]] = {
    ".pdf": _extract_pdf,
    ".docx": _extract_docx,
    ".txt": _extract_txt,
}


class DocumentParserService:
    """Validates, extracts text from, and identifies normalized skills in resumes."""

    def extract_text(self, filename: str, data: bytes) -> str:
        """Validate extension, signature, and extract sanitized readable text."""
        if not data:
            raise InvalidDocumentContentError("Uploaded file is empty.")

        extension = Path(filename).suffix.lower()
        extractor = _EXTRACTORS.get(extension)
        if extractor is None:
            raise UnsupportedFileTypeError(extension or "<none>")

        extracted = sanitize_untrusted_text(extractor(data))
        if not extracted:
            raise InvalidDocumentContentError(
                "No readable text could be extracted from the uploaded document."
            )
        return extracted

    def extract_skills(self, text: str) -> list[str]:
        """Extract and normalize recognized technical skills from resume text."""
        normalized_text = text.lower()
        found: list[str] = []
        seen: set[str] = set()

        candidates = list(_ALL_CANONICAL_SKILLS) + list(SKILL_ALIASES.keys())
        for candidate in candidates:
            pattern = rf"(?<!\w){re.escape(candidate)}(?!\w)"
            if re.search(pattern, normalized_text):
                canonical = normalize_skill(candidate)
                if canonical not in seen:
                    seen.add(canonical)
                    found.append(canonical)
        return found

    def categorize_skills(self, skills: list[str]) -> dict[str, list[str]]:
        """Group normalized skills by category."""
        skill_set = {normalize_skill(s) for s in skills}
        grouped: dict[str, list[str]] = {}
        for category, items in SKILL_CATEGORIES.items():
            matched = [item for item in items if item in skill_set]
            if matched:
                grouped[category] = matched
        return grouped
