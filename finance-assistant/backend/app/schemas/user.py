from __future__ import annotations

import datetime as dt

from pydantic import BaseModel, ConfigDict, EmailStr


class UserBase(BaseModel):
    name: str
    currency: str = "IDR"
    monthly_income: float = 0.0


class UserUpdate(BaseModel):
    name: str | None = None
    currency: str | None = None
    monthly_income: float | None = None


class UserOut(UserBase):
    id: int
    email: EmailStr
    created_at: dt.datetime

    model_config = ConfigDict(from_attributes=True)
