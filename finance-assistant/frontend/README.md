# AI Finance Assistant — Frontend

React + Vite + Tailwind CSS v4 + React Router + Recharts.

## Setup

```bash
npm install
cp .env.example .env   # isi VITE_API_URL sesuai backend
npm run dev
```

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run lint` — ESLint check
- `npm run preview` — preview production build

## Design System (Neo-Brutalist "FinAI")

Token desain (warna, spacing, font size+weight+line-height) didefinisikan di
`src/index.css` lewat blok `@theme` Tailwind v4 — namanya sengaja meniru
mockup asli (`bg-primary-container`, `text-headline-lg`, `p-sm`, dst) supaya
markup bisa dipakai langsung tanpa rename class.

Elemen signature: border hitam tebal (`.neo-border`) + shadow offset keras
tanpa blur (`.neo-shadow`, `.neo-shadow-sm`). Font: **Plus Jakarta Sans**
(di-load dari Google Fonts di `index.html`), ikon: **Material Symbols
Outlined** (`<span className="material-symbols-outlined">nama_ikon</span>`).

## Struktur

```
src/
  pages/
    Login.jsx           # full redirect ke {API_URL}/auth/login
    AuthCallback.jsx     # baca access_token/refresh_token dari query, simpan, redirect
    Onboarding.jsx        # wizard 3 langkah: income, kategori, tujuan
    Dashboard.jsx          # hero net worth, expenses bento, savings mini, investasi
    Budget.jsx              # AI insight banner, kartu budget per kategori, form goal baru
    Transactions.jsx         # weekly chart, pie kategori, AI smart analysis, list transaksi
    Goals.jsx                 # progress goals, milestone cards, risk profile + AI allocation
    Chat.jsx                   # chat UI dengan Fin
  components/
    Layout.jsx             # sidebar nav (desktop) + topbar + bottom nav (mobile)
    ProtectedRoute.jsx      # guard: redirect ke /login jika belum auth
    ProgressBar.jsx          # progress bar neo-brutalist reusable
    Avatar.jsx                # avatar inisial dari nama user (pengganti foto placeholder mockup)
  context/
    AuthContext.jsx         # state user, bootstrap session, login(), logout()
  lib/
    api.js                  # axios instance + auto-refresh access token on 401
```

## Auth Flow (Minggu 2)

1. Klik "Masuk dengan Google" → full browser redirect ke backend `/auth/login`
2. Backend handle Google OAuth, redirect balik ke `/auth/callback?access_token=...&refresh_token=...`
3. `AuthCallback.jsx` simpan token, fetch `/users/me`, lalu redirect:
   - User baru → `/onboarding`
   - User lama → `/`
4. `ProtectedRoute` melindungi semua halaman utama, redirect ke `/login` jika belum auth
5. `lib/api.js` otomatis refresh access token saat 401 (sekali retry), pakai refresh token
   yang tersimpan — jika refresh juga gagal, token dibersihkan dan user diarahkan login lagi

## Status

- ✅ Login page (redirect Google OAuth)
- ✅ AuthCallback page (terima & simpan token)
- ✅ AuthContext (bootstrap session, login, logout, refetchUser)
- ✅ ProtectedRoute (guard halaman)
- ✅ Onboarding wizard (income, kategori utama, tujuan — submit ke `/users/me` & `/goals`)
- ✅ Auto-refresh token di axios interceptor
- ✅ Desain neo-brutalist diterapkan ke seluruh halaman: Login, Onboarding, Layout,
  Dashboard, Budget, Transactions, Goals, Chat
- ✅ Transaksi: CRUD penuh terhubung ke API asli (halaman `/transactions`,
  `/transactions/new`, `/transactions/:id/edit`), filter kategori & tanggal,
  pagination, hapus dengan konfirmasi
- ⏳ Weekly chart & pie kategori di halaman Transactions masih data statis
  (butuh endpoint agregasi → Minggu 9)
- ⏳ Upload CSV/Excel masih tombol disabled → Minggu 4
- ⏳ Dashboard, Budget, Goals masih data statis → Fase 2-4 (lihat komentar
  `TODO (Minggu N)` di tiap file)
