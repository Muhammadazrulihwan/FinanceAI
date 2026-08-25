# AI-Powered Personal Finance Assistant — MVP

Monorepo: `backend/` (FastAPI) + `frontend/` (React + Vite + Tailwind).

Lihat `prd.md` dan `instruction.md` untuk spesifikasi produk & AI lengkap.

## Quick Start

### Backend
```bash
cd backend
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Roadmap (12 Minggu)

| Fase | Minggu | Status |
|------|--------|--------|
| 1. Foundation | 1-2 | ✅ Selesai (setup + auth) |
| 2. Core Features | 3-5 | ⏳ |
| 3. AI Integration | 6-8 | ⏳ |
| 4. Dashboard & Goals | 9-10 | ⏳ |
| 5. Polish & Testing | 11-12 | ⏳ |

Detail task per minggu: lihat `Finance_Assistant_Dev_Tracker.xlsx`.
