"""SkillGraphService unit tests."""

from app.services.skill_graph import SkillGraphService


def test_analyze_gap_orders_prerequisites() -> None:
    service = SkillGraphService()
    result = service.analyze_gap(
        current_skills=["git"],
        target_role="Backend Engineer",
    )

    assert "git" in result.matched_skills
    assert "python" in result.missing_skills
    assert result.readiness_score > 0
    # Prerequisite 'python' should precede 'fastapi', and 'sql' should precede 'postgresql'.
    assert result.learning_path.index("python") < result.learning_path.index("fastapi")
    assert result.learning_path.index("sql") < result.learning_path.index("postgresql")
