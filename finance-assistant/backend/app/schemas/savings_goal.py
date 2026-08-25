from __future__ import annotations

import datetime as dt

from pydantic import BaseModel, ConfigDict

from app.models.savings_goal import GoalStatus


class SavingsGoalCreate(BaseModel):
    name: str
    target_amount: float
    target_date: dt.date | None = None


class SavingsGoalUpdate(BaseModel):
    name: str | None = None
    target_amount: float | None = None
    current_amount: float | None = None
    target_date: dt.date | None = None
    status: GoalStatus | None = None


class SavingsGoalOut(BaseModel):
    id: int
    name: str
    target_amount: float
    current_amount: float
    target_date: dt.date | None = None
    status: GoalStatus

    model_config = ConfigDict(from_attributes=True)
