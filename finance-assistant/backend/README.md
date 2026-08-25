# AI Finance Assistant — Backend

FastAPI + SQLAlchemy + SQLite + Gemini API.

## Setup

```bash
python3 -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
```

Isi `.env`:
- `JWT_SECRET_KEY` dan `SESSION_SECRET_KEY` — generate random string panjang
  (mis. `python3 -c "import secrets; print(secrets.token_urlsafe(48))"`)
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` — dari Google Cloud Console
  (OAuth 2.0 Client ID, tipe "Web application", authorized redirect URI:
  `http://localhost:8000/auth/callback`)
- `GEMINI_API_KEY` — dari Google AI Studio

```bash
uvicorn app.main:app --reload
```

API docs: `http://localhost:8000/docs`

## Testing

```bash
pytest tests/ -v
```

### Testing manual tanpa Google OAuth

Belum punya kredensial Google OAuth tapi mau coba endpoint via curl/Swagger UI?
Generate access token langsung dari DB:

```bash
python3 scripts/create_test_token.py
# atau dengan email/nama custom:
python3 scripts/create_test_token.py --email azrul@example.com --name "Azrul"
```

Script ini idempoten — menjalankannya lagi dengan email yang sama akan
reuse user yang sudah ada, bukan membuat duplikat. Token yang dicetak siap
dipakai:

```bash
curl http://localhost:8000/users/me -H "Authorization: Bearer <token>"
curl http://localhost:8000/transactions/ -H "Authorization: Bearer <token>"
```

> Catatan: ini hanya **access token** (berlaku 1 jam, sesuai
> `ACCESS_TOKEN_EXPIRE_MINUTES`), tanpa refresh token — cukup untuk testing
> endpoint API satu per satu. Untuk testing penuh lewat frontend (yang butuh
> refresh token juga), tetap perlu login via Google OAuth asli.

## Lint

```bash
ruff check app/ tests/
```

## Struktur

```
app/
  main.py             # FastAPI entrypoint, middleware (CORS, Session), router registration
  core/
    config.py         # Settings (pydantic-settings, baca dari .env)
    security.py       # JWT access token + opaque refresh token helpers
    oauth.py           # Authlib Google OAuth client registry
    deps.py            # get_current_user dependency (validasi access token)
    time.py            # helper utcnow() (naive UTC, hindari deprecation)
  db/
    session.py          # SQLAlchemy engine, SessionLocal, Base, get_db
  models/              # User, Transaction, Budget, SavingsGoal, ChatHistory, RefreshToken
  schemas/             # Pydantic request/response schemas
  routers/             # auth, users, transactions, budgets, goals, ai
  ai/
    gemini_client.py    # Wrapper Gemini API (model & temperature per use case)
    prompts/            # Prompt templates versioned (chat_system.v1.txt, dst)
tests/
  test_health.py        # sanity check
  test_auth.py           # refresh token flow, logout/revoke, protected route guard
  test_transactions.py    # CRUD, validasi, pagination, filter, isolasi antar user
scripts/
  create_test_token.py    # generate access token testing tanpa perlu Google OAuth
```

## Auth Flow (Minggu 2)

1. Frontend redirect penuh (bukan fetch) ke `GET /auth/login`
2. Backend redirect ke Google consent screen (Authlib)
3. Google redirect balik ke `GET /auth/callback` dengan auth code
4. Backend exchange code → ambil profil user → find-or-create `User` row
5. Backend issue **access token** (JWT, 1 jam) + **refresh token** (opaque random,
   7 hari, hash-nya disimpan di tabel `refresh_tokens` agar bisa di-revoke)
6. Backend redirect ke `{FRONTEND_URL}/auth/callback?access_token=...&refresh_token=...&is_new_user=...`
7. Frontend simpan token, redirect ke `/onboarding` (user baru) atau `/` (user lama)
8. `POST /auth/refresh` — tukar refresh token valid → access token baru
9. `POST /auth/logout` — revoke refresh token (set `revoked=true` di DB)

> Catatan: testing `/auth/login` end-to-end butuh akses internet ke
> `accounts.google.com` (discovery doc OpenID Connect) dan kredensial OAuth
> asli — tidak bisa diuji di sandbox tanpa akses tersebut, tapi sudah
> diverifikasi error berhenti tepat di titik request keluar (logic kode benar).

## Status (Minggu 3)

- ✅ Google OAuth 2.0 login + callback (Authlib)
- ✅ JWT access token (1 jam) + opaque refresh token (7 hari, revocable di DB)
- ✅ Endpoint `/auth/login`, `/auth/callback`, `/auth/refresh`, `/auth/logout`
- ✅ Middleware auth guard (`get_current_user` dependency)
- ✅ User Profile endpoint (`GET/PUT /users/me`)
- ✅ Transaction CRUD penuh: `POST/GET/PUT/DELETE /transactions`, `GET /transactions/{id}`
- ✅ Validasi: amount > 0, tanggal tidak boleh future, kategori tidak boleh blank
- ✅ Pagination (`page`, `page_size`) + filter (`category`, `date_from`, `date_to`)
- ✅ `GET /transactions/categories` — daftar kategori default (sinkron dengan
  prompt auto-categorization di instruction.md)
- ✅ Test: refresh flow, logout-revoke, transaction CRUD, validasi, pagination,
  isolasi data antar user (18 test, semua pass)
- ✅ Diverifikasi end-to-end via curl (server nyata, bukan hanya test client)
- ⏳ Upload CSV/Excel, AI auto-categorization, budget logic → Minggu 4-6
