# AI-Powered Personal Finance Assistant & Budget Planner

An intelligent web application that helps users manage finances, track expenses, set savings goals, and receive personalized financial advice powered by AI.

## Overview

FinanceAI is an MVP (Minimum Viable Product) designed for young professionals (22-35 years) who struggle with personal finance management. The platform combines expense tracking, budget planning, and AI-powered insights to help users achieve their financial goals.

## Features

### Core Features (MVP Phase)
- **Authentication**: Google OAuth 2.0 + JWT session management
- **Expense Tracking**: Manual input, CSV/Excel import, transaction history
- **Budget Management**: Set monthly budgets per category with real-time progress tracking
- **Savings Goals**: Create, track, and manage personal savings goals
- **AI Chat Assistant**: Chat with Gemini AI for personalized financial advice
- **Dashboard**: Overview of income, expenses, and spending trends
- **Analytics**: Visual charts and spending insights per category

### AI-Powered Features
- **Auto-Categorization**: AI detects transaction categories from descriptions
- **Monthly Reports**: Personalized financial insights and recommendations
- **Anomaly Detection**: Identify unusual spending patterns
- **Goal Coaching**: AI tips to help achieve savings goals faster

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 19 + Vite | Fast, component-based UI |
| **Styling** | Tailwind CSS 4 | Modern, utility-first CSS |
| **Charts** | Recharts | Interactive data visualization |
| **Backend** | FastAPI (Python 3.11) | Async, high-performance API |
| **Database** | SQLite + SQLAlchemy | Simple, file-based persistence |
| **AI Engine** | Google Generative AI (Gemini) | LLM for financial insights |
| **Authentication** | Google OAuth 2.0 + JWT | Secure, user-friendly login |
| **File Processing** | Pandas | CSV/Excel import handling |

## Project Structure

```
finance-assistant/
├── backend/                    # FastAPI application
│   ├── app/
│   │   ├── ai/                # Gemini integration & prompts
│   │   ├── core/              # Config, security, OAuth
│   │   ├── db/                # Database session
│   │   ├── models/            # SQLAlchemy ORM models
│   │   ├── routers/           # API endpoints
│   │   ├── schemas/           # Pydantic validation schemas
│   │   └── main.py            # FastAPI app setup
│   ├── tests/                 # Test suite
│   ├── scripts/               # Utility scripts
│   ├── requirements.txt       # Python dependencies
│   └── pyproject.toml         # Ruff & Black config
│
├── frontend/                  # React Vite application
│   ├── src/
│   │   ├── components/        # Reusable React components
│   │   ├── pages/             # Page components
│   │   ├── context/           # React context (Auth)
│   │   ├── lib/               # API client & utilities
│   │   ├── assets/            # Images, icons
│   │   ├── App.jsx            # Main app component
│   │   └── main.jsx           # Entry point
│   ├── package.json           # Node dependencies
│   ├── vite.config.js         # Vite configuration
│   └── index.html             # HTML template
│
└── prd.md                     # Product Requirements Document
```

## Getting Started

### Prerequisites
- Python 3.11+
- Node.js 18+
- Git
- Google OAuth credentials (for authentication)
- Gemini API key (for AI features)

### Backend Setup

```bash
cd finance-assistant/backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Setup environment variables
cp .env.example .env
# Edit .env and add your Google OAuth & Gemini API keys

# Run migrations & start server
uvicorn app.main:app --reload
```

Backend runs on `http://localhost:8000`

### Frontend Setup

```bash
cd finance-assistant/frontend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env and add backend API URL

# Start development server
npm run dev
```

Frontend runs on `http://localhost:5173`

## Environment Variables

### Backend (`.env`)
```
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GEMINI_API_KEY=your-gemini-api-key
SECRET_KEY=your-jwt-secret-key
DATABASE_URL=sqlite:///./finance_assistant.db
```

### Frontend (`.env`)
```
VITE_API_URL=http://localhost:8000
VITE_GOOGLE_CLIENT_ID=your-google-client-id
```

## API Endpoints

### Authentication
- `GET /auth/login` - Initiate Google OAuth
- `GET /auth/callback` - OAuth callback
- `POST /auth/refresh` - Refresh JWT token
- `POST /auth/logout` - Logout user

### Transactions
- `GET /transactions/` - List all transactions
- `POST /transactions/` - Create new transaction
- `PUT /transactions/{id}` - Update transaction
- `DELETE /transactions/{id}` - Delete transaction
- `POST /transactions/upload-csv` - Import CSV/Excel
- `GET /transactions/categories` - Get available categories

### Budget
- `GET /budget/` - Get all budgets with progress
- `POST /budget/` - Create budget
- `PUT /budget/{id}` - Update budget
- `DELETE /budget/{id}` - Delete budget

### Goals
- `GET /goals/` - List all savings goals
- `POST /goals/` - Create new goal
- `PUT /goals/{id}` - Update goal
- `DELETE /goals/{id}` - Delete goal

### AI Features
- `POST /ai/chat` - Chat with AI assistant
- `POST /ai/categorize` - Auto-categorize transaction
- `POST /ai/monthly-report` - Generate monthly report
- `POST /ai/goal-coaching/{goal_id}` - Get goal coaching tips

## Development

### Running Tests

```bash
cd finance-assistant/backend
pytest
```

### Code Quality

```bash
# Backend linting & formatting
ruff check .
black .

# Frontend linting
npm run lint
```

## Development Roadmap (12 Weeks)

| Phase | Weeks | Status | Deliverables |
|-------|-------|--------|--------------|
| Foundation | 1-2 | ✅ Done | Auth, DB schema, project setup |
| Core Features | 3-5 | ⏳ In Progress | Transactions, budgets, CSV import |
| AI Integration | 6-8 | ⏳ Planned | Chat, categorization, reports |
| Dashboard & Goals | 9-10 | ⏳ Planned | Charts, analytics, goals |
| Polish & Testing | 11-12 | ⏳ Planned | QA, UX refinement, deployment |

## Success Metrics (6 Month Target)

- 500+ registered users
- 200+ monthly active users
- 10+ transactions per user per month
- 3+ AI chat sessions per user per month
- 30%+ users achieving at least 1 savings goal
- 40%+ month-2 retention rate

## Contributing

This is an MVP project. Contributions welcome for bug fixes and feature implementations aligned with the PRD.

## License

MIT License - see LICENSE file for details

## Contact

For questions or feedback, contact: [your-email@example.com]

---

**Status**: MVP Development  
**Last Updated**: August 2026
