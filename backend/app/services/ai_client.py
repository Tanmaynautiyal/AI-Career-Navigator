"""Google GenAI structured JSON client wrapper with retry and timeout handling."""

import logging
from typing import TypeVar

from google import genai
from google.genai import types
from pydantic import BaseModel
from tenacity import retry, stop_after_attempt, wait_exponential

from app.core.config import Settings
from app.core.exceptions import ExternalServiceError

logger = logging.getLogger(__name__)

SchemaT = TypeVar("SchemaT", bound=BaseModel)


class GeminiAIClient:
    """Thin wrapper around the Google GenAI SDK with structured JSON validation."""

    def __init__(self, settings: Settings) -> None:
        self._model = settings.gemini_model
        self._api_key = settings.gemini_api_key.strip()
        self._client = (
            genai.Client(
                api_key=self._api_key,
                http_options=types.HttpOptions(timeout=15000),
            )
            if self._api_key
            else None
        )

    @property
    def is_configured(self) -> bool:
        """Return True if a non-empty Gemini API key is configured."""
        return self._client is not None

    @retry(
        stop=stop_after_attempt(2),
        wait=wait_exponential(multiplier=1, min=1, max=4),
        reraise=True,
    )
    def generate_structured(
        self,
        *,
        system_instruction: str,
        user_payload: str,
        schema: type[SchemaT],
    ) -> SchemaT:
        """Generate a schema-validated JSON response from Gemini."""
        if self._client is None:
            raise ExternalServiceError("Gemini", "GEMINI_API_KEY is not configured.")
        try:
            response = self._client.models.generate_content(
                model=self._model,
                contents=user_payload,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    response_mime_type="application/json",
                    response_schema=schema,
                    temperature=0.2,
                ),
            )
            raw_text = (response.text or "").strip()
            if not raw_text:
                raise ExternalServiceError("Gemini", "Received empty response.")
            return schema.model_validate_json(raw_text)
        except ExternalServiceError:
            raise
        except Exception as exc:
            logger.warning("Gemini structured generation failed: %s", exc)
            raise ExternalServiceError("Gemini", str(exc)) from exc
