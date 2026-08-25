import { useState } from "react";

import ProgressBar from "../components/ProgressBar";

// TODO (Minggu 10): ganti data statis dengan GET /goals, hubungkan radio
// risk-profile & alokasi ke endpoint terkait, dan AI portfolio suggestion
// ke POST /ai/goal-coaching saat backend AI sudah siap (Fase 3).
const MILESTONES = [
  {
    id: 1,
    name: "Emergency Fund",
    note: "Target: 6 bulan biaya hidup ($15,000)",
    icon: "emergency",
    iconBg: "bg-secondary-container",
    current: 12000,
    target: 15000,
    status: { label: "ON TRACK", className: "bg-secondary text-on-secondary" },
    tone: "secondary",
  },
  {
    id: 2,
    name: "Dream House",
    note: "Target uang muka ($30,000)",
    icon: "home",
    iconBg: "bg-primary-container",
    current: 8500,
    target: 30000,
    status: { label: "PERLU PERHATIAN", className: "bg-magenta-accent text-on-primary" },
    tone: "primary",
  },
  {
    id: 3,
    name: "Japan 2025",
    note: "Dana liburan & penginapan ($5,000)",
    icon: "flight_takeoff",
    iconBg: "bg-tertiary-container",
    current: 4000,
    target: 5000,
    status: { label: "AKTIF", className: "bg-tertiary text-on-tertiary" },
    tone: "tertiary",
  },
];

const RISK_PROFILES = [
  {
    id: "aggressive",
    label: "Aggressive Growth",
    desc: "Volatilitas tinggi, potensi imbal hasil jangka panjang maksimal.",
  },
  {
    id: "moderate",
    label: "Moderate Balanced",
    desc: "Pertumbuhan stabil dengan proteksi pasar moderat.",
  },
  {
    id: "conservative",
    label: "Conservative",
    desc: "Menjaga modal dengan pertumbuhan minimal.",
  },
];

const ALLOCATION = [
  { label: "Tech Equities (45%)", percent: 45, dotClass: "bg-magenta-accent", barClass: "bg-magenta-accent" },
  { label: "Green Energy ETFs (25%)", percent: 25, dotClass: "bg-secondary", barClass: "bg-secondary" },
  { label: "Crypto Assets (15%)", percent: 15, dotClass: "bg-tertiary-container", barClass: "bg-tertiary-container" },
  { label: "Global Bonds (15%)", percent: 15, dotClass: "bg-ink-black", barClass: "bg-ink-black" },
];

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Goals() {
  const [riskProfile, setRiskProfile] = useState("aggressive");

  const totalCurrent = MILESTONES.reduce((sum, m) => sum + m.current, 0);
  const totalTarget = MILESTONES.reduce((sum, m) => sum + m.target, 0);
  const overallPercent = Math.round((totalCurrent / totalTarget) * 100);

  return (
    <div className="space-y-xl">
      {/* Hero progress + AI suggestion */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <div className="md:col-span-8 bg-surface neo-border p-lg neo-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
            <span className="material-symbols-outlined text-[120px] text-primary">savings</span>
          </div>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg font-extrabold mb-sm">
            Progres Saat Ini
          </h2>
          <div className="flex items-end gap-sm mb-lg">
            <span className="font-display-hero-mobile md:font-display-hero text-display-hero-mobile md:text-display-hero text-secondary font-extrabold">
              {formatCurrency(totalCurrent)}
            </span>
            <span className="font-body-lead text-body-lead mb-xs text-on-surface-variant">
              dari total target {formatCurrency(totalTarget)}
            </span>
          </div>
          <ProgressBar percent={overallPercent} tone="secondary-dim" height="h-8" />
          <div className="mt-sm flex justify-between font-label-bold text-label-bold">
            <span>{overallPercent}% Tercapai</span>
            <span className="text-on-surface-variant">Estimasi 8 bulan lagi</span>
          </div>
        </div>

        <div className="md:col-span-4 bg-tertiary-container neo-border p-lg neo-shadow flex flex-col justify-center">
          <p className="font-label-bold text-label-bold text-on-tertiary-container uppercase tracking-widest mb-xs">
            SARAN AI
          </p>
          <h3 className="font-body-lead text-body-lead font-bold mb-sm">
            Tambah $200/bulan ke goal Dream House.
          </h3>
          <p className="font-body-md text-body-md mb-lg">
            Kamu menghemat 12% lebih banyak dari makan di luar bulan ini. Mengalihkan ini ke tabungan bisa
            memotong 3 bulan dari target waktu.
          </p>
          <button
            type="button"
            className="bg-ink-black text-on-primary font-button-text text-button-text py-sm px-md neo-border shadow-[4px_4px_0px_0px_rgba(221,64,205,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
          >
            Terapkan Perubahan
          </button>
        </div>
      </section>

      {/* Milestones */}
      <section>
        <div className="flex justify-between items-end mb-lg">
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile font-extrabold">
            Milestone Aktif
          </h2>
          <button type="button" className="flex items-center gap-xs font-label-bold text-label-bold text-primary hover:underline">
            Lihat Semua <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {MILESTONES.map((m) => {
            const percent = Math.round((m.current / m.target) * 100);
            return (
              <div
                key={m.id}
                className="bg-surface neo-border p-lg neo-shadow flex flex-col hover:-translate-y-1 transition-transform"
              >
                <div className="flex justify-between items-start mb-md">
                  <div className={`p-xs neo-border ${m.iconBg}`}>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      {m.icon}
                    </span>
                  </div>
                  <span className={`${m.status.className} font-caption text-caption px-sm py-1 rounded-full neo-border`}>
                    {m.status.label}
                  </span>
                </div>
                <h3 className="font-body-lead text-body-lead font-bold mb-xs">{m.name}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-lg">{m.note}</p>
                <div className="mt-auto space-y-sm">
                  <div className="flex justify-between font-label-bold text-label-bold">
                    <span>{formatCurrency(m.current)}</span>
                    <span>{percent}%</span>
                  </div>
                  <ProgressBar percent={percent} tone={m.tone} height="h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Risk profile + AI allocation */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        <div className="lg:col-span-5 bg-ink-black text-on-primary p-lg shadow-[8px_9px_0px_0px_rgba(221,64,205,1)]">
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile font-extrabold mb-lg">
            Profil Risiko
          </h2>
          <div className="space-y-md">
            {RISK_PROFILES.map((profile) => (
              <label
                key={profile.id}
                className={`flex items-center gap-md p-md border-2 cursor-pointer transition-all hover:bg-primary-fixed-dim hover:text-ink-black ${
                  riskProfile === profile.id
                    ? "border-on-primary bg-on-primary-fixed-variant"
                    : "border-on-primary bg-transparent"
                }`}
              >
                <input
                  type="radio"
                  name="risk"
                  className="w-6 h-6 accent-magenta-accent"
                  checked={riskProfile === profile.id}
                  onChange={() => setRiskProfile(profile.id)}
                />
                <div>
                  <p className="font-label-bold text-label-bold">{profile.label}</p>
                  <p className="text-caption font-caption opacity-80">{profile.desc}</p>
                </div>
              </label>
            ))}
          </div>
          <div className="mt-lg pt-lg border-t border-on-primary/20">
            <p className="text-caption font-caption italic opacity-70">
              * Profil AI didasarkan pada kebiasaan belanja & data profilmu.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-surface-container-lowest neo-border p-lg neo-shadow flex flex-col relative">
          <div className="h-1 bg-tertiary-container absolute top-0 left-0 right-0" />
          <div className="flex justify-between items-start mb-lg">
            <div>
              <h2 className="font-headline-lg-mobile text-headline-lg-mobile font-extrabold">
                Saran Portofolio AI
              </h2>
              <p className="text-on-surface-variant">
                Dioptimalkan untuk profil {RISK_PROFILES.find((p) => p.id === riskProfile)?.label}
              </p>
            </div>
            <div className="p-sm bg-highlight-yellow neo-border rotate-3">
              <span className="font-label-bold text-label-bold">+12.4% Est. APY</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg flex-1">
            <div className="space-y-md">
              {ALLOCATION.map((a) => (
                <div key={a.label} className="flex items-center gap-sm">
                  <div className={`w-4 h-4 ${a.dotClass} border border-ink-black`} />
                  <div className="flex-1">
                    <p className="font-label-bold text-label-bold">{a.label}</p>
                    <div className="w-full h-2 bg-surface-variant mt-1 border border-ink-black">
                      <div className={`h-full ${a.barClass}`} style={{ width: `${a.percent}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-col justify-center items-center bg-surface-container-low border-2 border-dashed border-ink-black p-md">
              <p className="text-center font-body-md text-body-md mb-md">
                FinAI menganalisis 4.500+ sinyal pasar untuk membuat alokasi khusus ini berdasarkan surplus
                bulananmu.
              </p>
              <button
                type="button"
                className="w-full bg-primary text-on-primary font-button-text text-button-text py-sm neo-border shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none hover:bg-magenta-accent transition-all"
              >
                Jalankan Alokasi
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
