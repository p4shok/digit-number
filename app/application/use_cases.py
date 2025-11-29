# app/application/use_cases.py
from dataclasses import dataclass
from typing import List

from app.domain.services import DigitCounterService


@dataclass
class CountDigitsResult:
    unique_digits_count: int
    unique_digits: List[int]


class CountUniqueDigitsUseCase:
    """Use case: подсчитать количество различных цифр в числе."""

    def __init__(self, digit_counter_service: DigitCounterService) -> None:
        self._digit_counter_service = digit_counter_service

    def execute(self, number_str: str) -> CountDigitsResult:
        unique_digits = self._digit_counter_service.count_unique_digits(number_str)
        # Сортируем для предсказуемого вывода
        sorted_digits = sorted(unique_digits)
        return CountDigitsResult(
            unique_digits_count=len(sorted_digits),
            unique_digits=sorted_digits,
        )
