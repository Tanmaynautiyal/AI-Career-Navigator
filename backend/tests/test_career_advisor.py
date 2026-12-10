"""CareerAdvisorService unit tests for Gemini integration and rule-based fallback."""

from app.core.exceptions import ExternalServiceError
from app.schemas.career import SkillGapRequest
from app.services.career_advisor import CareerAdvisorService
from app.services.skill_graph import SkillGraphService


class _FailingAIClient:
    is_configured = True

    def generate_structured(self, **_kwargs):
        raise ExternalServiceError("Gemini", "Quota exceeded")


def test_rule_based_fallback_without_consent() -> None:
    advisor = CareerAdvisorService(skill_graph=SkillGraphService(), ai_client=_FailingAIClient())  # type: ignore[arg-type]
    result = advisor.recommend_path(
        SkillGapRequest(
            current_skills=["python", "git"],
            target_role="Backend Engineer",
            ai_consent=False,
        )
    )
    assert result.advisory_source == "rule_based_fallback"
    assert len(result.roadmap_steps) > 0
    assert len(result.recommended_projects) > 0


def test_graceful_fallback_on_ai_failure() -> None:
    advisor = CareerAdvisorService(skill_graph=SkillGraphService(), ai_client=_FailingAIClient())  # type: ignore[arg-type]
    result = advisor.recommend_path(
        SkillGapRequest(
            current_skills=["python", "sql"],
            target_role="Backend Engineer",
            ai_consent=True,
        )
    )
    assert result.advisory_source == "rule_based_fallback"
    assert "fastapi" in result.missing_skills
    assert any(p.target_skill in result.missing_skills for p in result.recommended_projects)
