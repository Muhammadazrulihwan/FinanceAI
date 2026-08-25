from fastapi import APIRouter, Depends

from app.core.deps import get_current_user
from app.models.user import User

router = APIRouter(prefix="/ai", tags=["ai"])


@router.post("/chat")
def chat(current_user: User = Depends(get_current_user)):
    """TODO (Minggu 7): kirim ke Gemini dengan chat_system.v1.txt + last 10 messages."""
    return {"message": "TODO: implement AI chat assistant"}


@router.post("/categorize")
def categorize():
    """TODO (Minggu 6): kirim deskripsi transaksi ke Gemini, return kategori."""
    return {"message": "TODO: implement auto-categorization"}


@router.post("/monthly-report")
def monthly_report(current_user: User = Depends(get_current_user)):
    """TODO (Minggu 8): generate laporan bulanan via GEMINI_REPORT_MODEL, cache 24 jam."""
    return {"message": "TODO: implement monthly report generation"}


@router.post("/goal-coaching/{goal_id}")
def goal_coaching(goal_id: int, current_user: User = Depends(get_current_user)):
    """TODO (Minggu 10): generate coaching message untuk savings goal tertentu."""
    return {"message": "TODO: implement AI goal coaching"}
