from __future__ import annotations

import datetime as dt

from pydantic import BaseModel, ConfigDict, Field, field_validator

from app.models.transaction import TransactionSource, TransactionType


class TransactionCreate(BaseModel):
    amount: float = Field(gt=0, description="Must be a positive number")
    type: TransactionType
    category: str = Field(min_length=1, max_length=64)
    description: str | None = Field(default=None, max_length=255)
    date: dt.date

    @field_validator("date")
    @classmethod
    def date_not_in_future(cls, value: dt.date) -> dt.date:
        if value > dt.date.today():
            raise ValueError("Transaction date cannot be in the future")
        return value

    @field_validator("category")
    @classmethod
    def category_not_blank(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Category cannot be blank")
        return value


class TransactionUpdate(BaseModel):
    amount: float | None = Field(default=None, gt=0)
    type: TransactionType | None = None
    category: str | None = Field(default=None, min_length=1, max_length=64)
    description: str | None = Field(default=None, max_length=255)
    date: dt.date | None = None

    @field_validator("date")
    @classmethod
    def date_not_in_future(cls, value: dt.date | None) -> dt.date | None:
        if value is not None and value > dt.date.today():
            raise ValueError("Transaction date cannot be in the future")
        return value


class TransactionOut(BaseModel):
    id: int
    amount: float
    type: TransactionType
    category: str
    description: str | None = None
    date: dt.date
    source: TransactionSource
    created_at: dt.datetime

    model_config = ConfigDict(from_attributes=True)


class TransactionListOut(BaseModel):
    items: list[TransactionOut]
    total: int
    page: int
    page_size: int
