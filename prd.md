# Product Requirements Document (PRD)
## AI-Powered Personal Finance Assistant & Budget Planner

**Version:** 1.0.0  
**Date:** June 2026  
**Status:** MVP Planning  
**Scope:** MVP Startup

---

## 1. Executive Summary

Banyak individu kesulitan mengelola keuangan pribadi secara efektif. Ketiadaan tools yang sederhana, personal, dan mudah digunakan menyebabkan stres finansial, keputusan buruk, dan kegagalan mencapai tujuan keuangan. Produk ini hadir sebagai **AI-Powered Personal Finance Assistant** — platform berbasis web yang membantu pengguna merencanakan anggaran, melacak pengeluaran, mendapatkan insight berbasis AI, dan merencanakan tabungan secara personal.

---

## 2. Problem Statement

| # | Masalah | Dampak |
|---|---------|--------|
| 1 | Individu tidak memiliki kesadaran finansial yang cukup | Pengeluaran tidak terkontrol |
| 2 | Tools keuangan yang ada terlalu rumit atau tidak personal | Rendahnya adopsi pengguna |
| 3 | Sulit melacak pengeluaran harian secara konsisten | Budget tidak tercapai |
| 4 | Tidak ada akses ke saran finansial yang dipersonalisasi | Keputusan finansial yang buruk |
| 5 | Sulitnya merencanakan tabungan dan investasi awal | Tujuan finansial tidak tercapai |

---

## 3. Goals & Objectives

### Business Goals
- Membangun MVP yang siap divalidasi ke early users dalam **3 bulan**
- Mencapai **500 registered users** dalam 6 bulan pertama
- Membangun product-market fit di segmen young professionals (22–35 tahun)

### Product Goals
- Memberikan pengalaman manajemen keuangan yang sederhana, personal, dan berbasis AI
- Mengurangi waktu yang dibutuhkan pengguna untuk menganalisis keuangan pribadi
- Membantu pengguna mencapai setidaknya satu savings goal dalam 90 hari pertama

---

## 4. Target Users

**Primary Persona:** Young Professional  
- Usia 22–35 tahun  
- Baru mulai bekerja atau sudah bekerja 1–5 tahun  
- Belum memiliki kebiasaan mencatat keuangan  
- Familiar dengan teknologi dan aplikasi mobile/web  
- Memiliki kebutuhan menabung tapi bingung memulai  

**Secondary Persona:** Freelancer / Self-Employed  
- Penghasilan tidak tetap  
- Butuh pemisahan antara pengeluaran pribadi dan bisnis  
- Memerlukan perencanaan cash flow yang fleksibel  

---

## 5. Features & Requirements

### 5.1 Authentication & User Management
| Feature | Priority | Deskripsi |
|---------|----------|-----------|
| Google OAuth Login | P0 | Login satu klik menggunakan akun Google |
| JWT Session Management | P0 | Sesi aman dengan refresh token |
| User Profile | P1 | Nama, target bulanan, mata uang preferensi |
| Onboarding Flow | P1 | Wizard pengaturan awal (income, kategori utama, tujuan) |

### 5.2 Budget Planning & Tracking
| Feature | Priority | Deskripsi |
|---------|----------|-----------|
| Set Monthly Budget per Kategori | P0 | Makanan, transport, hiburan, dll |
| Real-time Budget Progress | P0 | Visual progress bar per kategori |
| Budget Alert Notification | P1 | Notifikasi saat mendekati atau melampaui limit |
| Custom Budget Categories | P1 | Pengguna bisa tambah kategori sendiri |

### 5.3 Expense Input & Management
| Feature | Priority | Deskripsi |
|---------|----------|-----------|
| Input Transaksi Manual | P0 | Form input: nominal, kategori, tanggal, catatan |
| Upload CSV/Excel | P0 | Import dari ekspor mobile banking (BCA, Mandiri, dll) |
| Auto-Categorization via AI | P1 | Gemini mendeteksi kategori dari deskripsi transaksi |
| Edit & Delete Transaksi | P0 | CRUD penuh untuk semua transaksi |
| Riwayat Transaksi | P0 | List dengan filter tanggal, kategori, nominal |

### 5.4 Expense Analysis & Insights
| Feature | Priority | Deskripsi |
|---------|----------|-----------|
| Dashboard Overview | P0 | Total income, total expense, sisa bulan ini |
| Chart Pengeluaran per Kategori | P0 | Pie chart / donut chart |
| Tren Pengeluaran Bulanan | P1 | Line chart perbandingan bulan-ke-bulan |
| Top Spending Categories | P1 | Highlight kategori terbesar bulan ini |
| Weekly Summary | P1 | Ringkasan mingguan otomatis |

### 5.5 AI-Based Financial Advice
| Feature | Priority | Deskripsi |
|---------|----------|-----------|
| AI Chat Assistant | P0 | Chat dengan Gemini untuk tanya soal keuangan pribadi |
| Personalized Monthly Report | P1 | Laporan AI bulanan berisi insight & rekomendasi |
| Anomaly Detection | P1 | AI mendeteksi pengeluaran tidak wajar |
| Smart Budget Suggestion | P2 | AI merekomendasikan alokasi budget berdasarkan histori |

### 5.6 Savings Goal Planning
| Feature | Priority | Deskripsi |
|---------|----------|-----------|
| Buat Savings Goal | P0 | Nama tujuan, target nominal, target tanggal |
| Progress Tracker | P0 | Visual progress menuju goal |
| Alokasi Dana ke Goal | P1 | User bisa alokasikan sebagian income ke goal |
| AI Goal Coaching | P1 | Gemini memberikan tips mencapai goal lebih cepat |

### 5.7 Basic Investment Guidance
| Feature | Priority | Deskripsi |
|---------|----------|-----------|
| Profil Risiko User | P2 | Kuesioner untuk menentukan risk appetite |
| Rekomendasi Instrumen Dasar | P2 | Reksa dana, deposito, SBN berdasarkan profil |
| Edukasi Investasi | P2 | Konten singkat berbasis AI tentang instrumen |

> **Priority:** P0 = MVP Must-have | P1 = MVP Should-have | P2 = Post-MVP

---

## 6. Tech Stack

| Layer | Teknologi | Alasan |
|-------|-----------|--------|
| **Frontend** | React + Vite | Cepat, component-based, ekosistem luas |
| **UI Library** | Tailwind CSS + shadcn/ui | Desain modern, tidak perlu custom CSS banyak |
| **Visualisasi** | Recharts / Chart.js | Ringan, integrasi mudah dengan React |
| **Backend** | FastAPI (Python) | Async, performa tinggi, cocok untuk AI workload |
| **Database** | SQLite | Simple, file-based, cukup untuk MVP |
| **ORM** | SQLAlchemy | Python-native, mudah migrasi ke DB lain nanti |
| **AI Engine** | Gemini API (Google) | Powerful, free tier generous, multimodal |
| **Auth** | Google OAuth 2.0 + JWT | Single sign-on, aman, UX mudah |
| **File Processing** | Pandas | Parse CSV/Excel dari ekspor bank |

---

## 7. System Architecture

```
┌─────────────────────────────────────────────┐
│                  FRONTEND                    │
│         React (vite)+ Tailwind + Recharts    │
│  Dashboard | Chat | Goals | Transactions     │
└──────────────────┬──────────────────────────┘
                   │ HTTP/REST
┌──────────────────▼──────────────────────────┐
│                  BACKEND                     │
│               FastAPI (Python)               │
│  /auth  /transactions  /budget  /ai  /goals  │
└──────────┬─────────────────┬────────────────┘
           │                 │
┌──────────▼──────┐  ┌───────▼──────────────┐
│    SQLite DB    │  │     Gemini API        │
│  Users          │  │  - Chat completion    │
│  Transactions   │  │  - Auto-categorize    │
│  Budgets        │  │  - Financial advice   │
│  Goals          │  │  - Goal coaching      │
└─────────────────┘  └──────────────────────┘
```

---

## 8. Data Models (High-Level)

### User
```
id, email, name, google_id, currency, monthly_income, created_at
```

### Transaction
```
id, user_id, amount, type (income/expense), category, description, date, source (manual/csv)
```

### Budget
```
id, user_id, category, limit_amount, month, year
```

### SavingsGoal
```
id, user_id, name, target_amount, current_amount, target_date, status
```

### ChatHistory
```
id, user_id, role (user/assistant), content, created_at
```

---

## 9. Non-Functional Requirements

| Aspek | Target |
|-------|--------|
| **Performance** | API response < 500ms (non-AI), < 3s (AI) |
| **Security** | HTTPS, JWT expiry 1 jam, refresh token 7 hari |
| **Scalability** | SQLite cukup untuk MVP, siap migrasi ke PostgreSQL |
| **Usability** | Onboarding selesai < 3 menit, UI mobile-responsive |
| **Privacy** | Data keuangan tidak dibagikan ke pihak ketiga |

---

## 10. Out of Scope (MVP)

- Integrasi langsung dengan API bank (Open Banking)
- Fitur multi-currency real-time
- Mobile app (iOS/Android native)
- Social/sharing features
- Paid subscription / monetization layer

---

## 11. Success Metrics

| Metric | Target (6 bulan) |
|--------|-----------------|
| Registered Users | 500 |
| Monthly Active Users | 200 |
| Avg. Transactions Input/User/Bulan | > 10 |
| AI Chat Sessions/User/Bulan | > 3 |
| Users yang Berhasil Capai 1 Goal | > 30% |
| User Retention (Month 2) | > 40% |

---

## 12. Timeline (MVP - 12 Minggu)

| Fase | Minggu | Deliverable |
|------|--------|-------------|
| **Fase 1: Foundation** | 1–2 | Setup project, auth (Google OAuth + JWT), DB schema |
| **Fase 2: Core Features** | 3–5 | CRUD transaksi, input manual, upload CSV, basic budget |
| **Fase 3: AI Integration** | 6–8 | Gemini chat, auto-kategorisasi, monthly report |
| **Fase 4: Dashboard & Goals** | 9–10 | Charts, savings goals, dashboard overview |
| **Fase 5: Polish & Testing** | 11–12 | QA, UX polish, deployment, beta user onboarding |
