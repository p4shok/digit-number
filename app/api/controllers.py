# app/api/controllers.py
from fastapi import APIRouter, HTTPException, status

from app.api.schemas import CountDigitsRequest, CountDigitsResponse
from app.application.use_cases import CountUniqueDigitsUseCase
from app.domain.services import DigitCounterService
from app.core.exceptions import ValidationError

router = APIRouter(prefix="/api/v1/digits", tags=["digits"])

# Простая "ручная" DI: создаём сервисы здесь
digit_counter_service = DigitCounterService()
count_digits_use_case = CountUniqueDigitsUseCase(digit_counter_service)


@router.post(
    "/count-unique",
    response_model=CountDigitsResponse,
    status_code=status.HTTP_200_OK,
)
def count_unique_digits(request: CountDigitsRequest) -> CountDigitsResponse:
    try:
        result = count_digits_use_case.execute(request.number)
    except ValidationError as e:
        # Ошибка валидации входных данных -> 400 Bad Request
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=e.message,
        )
    except Exception:
        # Непредвиденная ошибка -> 500 Internal Server Error
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Внутренняя ошибка сервера.",
        )

    return CountDigitsResponse(
        unique_digits_count=result.unique_digits_count,
        unique_digits=result.unique_digits,
    )
