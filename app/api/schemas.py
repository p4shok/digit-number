from typing import List
from pydantic import BaseModel


class CountDigitsRequest(BaseModel):
    number: str


class CountDigitsResponse(BaseModel):
    unique_digits_count: int
    unique_digits: List[int]
