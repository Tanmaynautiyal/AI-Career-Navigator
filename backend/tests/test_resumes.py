"""Resume parsing, validation, and persistence tests."""

from io import BytesIO

from docx import Document
from fastapi.testclient import TestClient


def _build_docx_bytes(text: str) -> bytes:
    doc = Document()
    doc.add_paragraph(text)
    buf = BytesIO()
    doc.save(buf)
    return buf.getvalue()


def test_parse_txt_resume_and_normalize_aliases(client: TestClient) -> None:
    response = client.post(
        "/api/v1/resumes/parse",
        files={
            "file": (
                "resume.txt",
                b"Built APIs with Python, FastAPI, Postgres, Docker, and k8s.",
                "text/plain",
            )
        },
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["id"] >= 1
    assert payload["filename"] == "resume.txt"
    assert {"python", "fastapi", "postgresql", "docker", "kubernetes"} <= set(
        payload["extracted_skills"]
    )
    assert "Databases" in payload["categorized_skills"]


def test_parse_docx_resume(client: TestClient) -> None:
    docx_bytes = _build_docx_bytes("Experienced in TypeScript, React, SQL, and Git.")
    response = client.post(
        "/api/v1/resumes/parse",
        files={
            "file": (
                "cv.docx",
                docx_bytes,
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            )
        },
    )
    assert response.status_code == 200
    payload = response.json()
    assert {"typescript", "react", "sql", "git"} <= set(payload["extracted_skills"])


def test_parse_invalid_pdf_signature_returns_422(client: TestClient) -> None:
    response = client.post(
        "/api/v1/resumes/parse",
        files={"file": ("fake.pdf", b"not-a-real-pdf", "application/pdf")},
    )
    assert response.status_code == 422


def test_parse_empty_file_returns_422(client: TestClient) -> None:
    response = client.post(
        "/api/v1/resumes/parse",
        files={"file": ("empty.txt", b"", "text/plain")},
    )
    assert response.status_code == 422


def test_parse_unsupported_extension_returns_415(client: TestClient) -> None:
    response = client.post(
        "/api/v1/resumes/parse",
        files={"file": ("resume.exe", b"binary", "application/octet-stream")},
    )
    assert response.status_code == 415


def test_list_and_get_resume_history(client: TestClient) -> None:
    list_resp = client.get("/api/v1/resumes")
    assert list_resp.status_code == 200
    items = list_resp.json()
    assert len(items) >= 1

    detail_resp = client.get(f"/api/v1/resumes/{items[0]['id']}")
    assert detail_resp.status_code == 200
    assert detail_resp.json()["id"] == items[0]["id"]
