# app/domain/services.py
from typing import Set
from app.core.exceptions import ValidationError


class DigitCounterService:
    """Доменный сервис подсчёта различных цифр в натуральном числе."""

    def count_unique_digits(self, number_str: str) -> Set[int]:
        # 1. Базовые проверки
        if number_str is None or number_str.strip() == "":
            raise ValidationError("Число не должно быть пустым.")

        if not number_str.isdigit():
            raise ValidationError("Число должно содержать только десятичные цифры 0-9.")

        # 2. Натуральность (исключаем 0 и отрицательные, хотя минуса уже нет)
        # Если нужно разрешить 0 — эту проверку убираем/меняем
        if number_str == "0":
            raise ValidationError("Число должно быть натуральным (1, 2, 3, ...).")

        # 3. Основная логика
        unique_digits = {int(ch) for ch in number_str}
        return unique_digits
