from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.deps import get_current_user
from app.db.session import get_db
from app.models.budget import Budget
from app.models.transaction import Transaction, TransactionType
from app.models.user import User
from app.schemas.budget import BudgetCreate, BudgetOut, BudgetProgressOut, BudgetUpdate

router = APIRouter(prefix="/budget", tags=["budget"])


@router.post("/", response_model=BudgetOut)
def create_budget(
    payload: BudgetCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    budget = Budget(user_id=current_user.id, **payload.model_dump())
    db.add(budget)
    db.commit()
    db.refresh(budget)
    return budget


@router.get("/", response_model=list[BudgetProgressOut])
def list_budgets(
    month: int,
    year: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    budgets = db.query(Budget).filter(
        Budget.user_id == current_user.id, Budget.month == month, Budget.year == year
    ).all()

    result = []
    for b in budgets:
        spent = db.query(Transaction).filter(
            Transaction.user_id == current_user.id,
            Transaction.category == b.category,
            Transaction.type == TransactionType.expense,
        ).all()
        spent_amount = sum(
            t.amount for t in spent if t.date.month == month and t.date.year == year
        )
        result.append(
            BudgetProgressOut(
                id=b.id,
                category=b.category,
                limit_amount=b.limit_amount,
                month=b.month,
                year=b.year,
                spent_amount=spent_amount,
                remaining_amount=b.limit_amount - spent_amount,
                percent_used=(spent_amount / b.limit_amount * 100) if b.limit_amount else 0,
            )
        )
    return result


@router.put("/{budget_id}", response_model=BudgetOut)
def update_budget(
    budget_id: int,
    payload: BudgetUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    budget = db.query(Budget).filter(
        Budget.id == budget_id, Budget.user_id == current_user.id
    ).first()
    if not budget:
        raise HTTPException(status_code=404, detail="Budget not found")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(budget, field, value)
    db.commit()
    db.refresh(budget)
    return budget


@router.delete("/{budget_id}")
def delete_budget(
    budget_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    budget = db.query(Budget).filter(
        Budget.id == budget_id, Budget.user_id == current_user.id
    ).first()
    if not budget:
        raise HTTPException(status_code=404, detail="Budget not found")
    db.delete(budget)
    db.commit()
    return {"message": "Budget deleted"}
