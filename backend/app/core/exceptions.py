"""Domain exceptions and FastAPI exception handlers."""

from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse


class AppError(Exception):
    """Base application error carrying an HTTP status code and detail."""

    def __init__(self, message: str, status_code: int = status.HTTP_400_BAD_REQUEST) -> None:
        super().__init__(message)
        self.message = message
        self.status_code = status_code


class NotFoundError(AppError):
    """Raised when a requested resource does not exist."""

    def __init__(self, resource: str, identifier: str | int) -> None:
        super().__init__(
            message=f"{resource} '{identifier}' was not found.",
            status_code=status.HTTP_404_NOT_FOUND,
        )


class UnsupportedFileTypeError(AppError):
    """Raised when an uploaded document format is not supported."""

    def __init__(self, extension: str) -> None:
        super().__init__(
            message=f"Unsupported file type '{extension}'. Supported types: .pdf, .docx, .txt.",
            status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
        )


class InvalidDocumentContentError(AppError):
    """Raised when a document fails signature validation or has no readable text."""

    def __init__(self, detail: str) -> None:
        super().__init__(
            message=detail,
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
        )


class ExternalServiceError(AppError):
    """Raised when an upstream AI or external API call fails."""

    def __init__(self, service: str, detail: str) -> None:
        super().__init__(
            message=f"{service} request failed: {detail}",
            status_code=status.HTTP_502_BAD_GATEWAY,
        )


class UnauthorizedError(AppError):
    """Raised when authentication credentials are missing or invalid."""

    def __init__(self, detail: str = "Authentication required.") -> None:
        super().__init__(message=detail, status_code=status.HTTP_401_UNAUTHORIZED)


class ForbiddenError(AppError):
    """Raised when a user attempts to access a resource they do not own."""

    def __init__(self, detail: str = "You do not have permission to access this resource.") -> None:
        super().__init__(message=detail, status_code=status.HTTP_403_FORBIDDEN)


class RateLimitError(AppError):
    """Raised when a client exceeds the endpoint rate limit."""

    def __init__(self, detail: str = "Too many requests. Please try again shortly.") -> None:
        super().__init__(message=detail, status_code=status.HTTP_429_TOO_MANY_REQUESTS)


def register_exception_handlers(app: FastAPI) -> None:
    """Register global exception handlers on the FastAPI app."""

    @app.exception_handler(AppError)
    async def handle_app_error(_request: Request, exc: AppError) -> JSONResponse:
        return JSONResponse(
            status_code=exc.status_code,
            content={"error": {"message": exc.message, "type": type(exc).__name__}},
        )
