# app/core/exceptions.py
class DomainError(Exception):
    """Базовое доменное исключение."""
    pass


class ValidationError(DomainError):
    """Ошибка валидации входных доменных данных."""
    def __init__(self, message: str) -> None:
        self.message = message
        super().__init__(message)
