from pydantic import BaseModel, ConfigDict


class BudgetCreate(BaseModel):
    category: str
    limit_amount: float
    month: int
    year: int


class BudgetUpdate(BaseModel):
    limit_amount: float | None = None


class BudgetOut(BaseModel):
    id: int
    category: str
    limit_amount: float
    month: int
    year: int

    model_config = ConfigDict(from_attributes=True)


class BudgetProgressOut(BudgetOut):
    spent_amount: float
    remaining_amount: float
    percent_used: float
