"""Career roles, skill-gap analysis, and history persistence tests."""

from fastapi.testclient import TestClient


def test_list_career_roles(client: TestClient) -> None:
    response = client.get("/api/v1/career/roles")
    assert response.status_code == 200
    roles = response.json()
    titles = {role["title"] for role in roles}
    assert "Backend Engineer" in titles
    assert "AI Engineer" in titles


def test_analyze_career_and_persist_history(client: TestClient) -> None:
    analyze_resp = client.post(
        "/api/v1/career/analyze",
        json={
            "current_skills": ["python", "sql", "git"],
            "target_role": "Backend Engineer",
            "experience_years": 1,
        },
    )
    assert analyze_resp.status_code == 200
    data = analyze_resp.json()
    assert data["id"] >= 1
    assert data["target_role"] == "Backend Engineer"
    assert set(data["matched_skills"]) == {"python", "sql", "git"}
    assert "fastapi" in data["missing_skills"]

    history_resp = client.get("/api/v1/career/history")
    assert history_resp.status_code == 200
    history = history_resp.json()
    assert any(item["id"] == data["id"] for item in history)
