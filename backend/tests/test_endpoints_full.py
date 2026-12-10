"""Comprehensive tests for readiness, password change, progress, projects, and deletes."""

from fastapi.testclient import TestClient


def _register_and_get_headers(client: TestClient, email: str) -> dict[str, str]:
    resp = client.post(
        "/api/v1/auth/register",
        json={
            "email": email,
            "full_name": "Test Student",
            "password": "Password1234",
        },
    )
    assert resp.status_code == 201
    token = resp.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def test_readiness_endpoint(client: TestClient) -> None:
    resp = client.get("/api/v1/health/ready")
    assert resp.status_code == 200
    body = resp.json()
    assert body["status"] == "ready"
    assert body["database_connected"] is True


def test_role_detail_and_resources_filter(client: TestClient) -> None:
    role_resp = client.get("/api/v1/career/roles/backend-engineer")
    assert role_resp.status_code == 200
    assert role_resp.json()["title"] == "Backend Engineer"

    res_resp = client.get("/api/v1/career/resources?skill=fastapi")
    assert res_resp.status_code == 200
    assert len(res_resp.json()) == 1
    assert res_resp.json()[0]["skill"] == "fastapi"


def test_learning_progress_and_project_bookmarks_crud(client: TestClient) -> None:
    headers = _register_and_get_headers(client, "progress@example.com")

    # Upsert learning progress
    put_resp = client.put(
        "/api/v1/career/progress",
        headers=headers,
        json={"target_role": "Backend Engineer", "skill": "FastAPI", "completed": True},
    )
    assert put_resp.status_code == 200
    assert put_resp.json()["skill"] == "fastapi"
    assert put_resp.json()["completed"] is True

    list_prog = client.get("/api/v1/career/progress?target_role=Backend+Engineer", headers=headers)
    assert list_prog.status_code == 200
    assert len(list_prog.json()) == 1

    # Create, update, list, delete project bookmark
    create_proj = client.post(
        "/api/v1/career/projects",
        headers=headers,
        json={
            "title": "FastAPI Auth Microservice",
            "target_skill": "fastapi",
            "target_role": "Backend Engineer",
        },
    )
    assert create_proj.status_code == 201
    proj_id = create_proj.json()["id"]

    patch_proj = client.patch(
        f"/api/v1/career/projects/{proj_id}",
        headers=headers,
        json={"status": "in_progress"},
    )
    assert patch_proj.status_code == 200
    assert patch_proj.json()["status"] == "in_progress"

    del_proj = client.delete(f"/api/v1/career/projects/{proj_id}", headers=headers)
    assert del_proj.status_code == 200


def test_change_password_and_delete_resume_and_account(client: TestClient) -> None:
    headers = _register_and_get_headers(client, "lifecycle@example.com")

    pw_resp = client.post(
        "/api/v1/auth/change-password",
        headers=headers,
        json={"current_password": "Password1234", "new_password": "NewPassword5678"},
    )
    assert pw_resp.status_code == 200

    login_resp = client.post(
        "/api/v1/auth/login",
        json={"email": "lifecycle@example.com", "password": "NewPassword5678"},
    )
    assert login_resp.status_code == 200

    upload_resp = client.post(
        "/api/v1/resumes/parse",
        headers=headers,
        files={"file": ("temp.txt", b"Python SQL Docker", "text/plain")},
    )
    assert upload_resp.status_code == 200
    resume_id = upload_resp.json()["id"]

    del_resume = client.delete(f"/api/v1/resumes/{resume_id}", headers=headers)
    assert del_resume.status_code == 200

    del_account = client.delete("/api/v1/auth/me", headers=headers)
    assert del_account.status_code == 200
