import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import api from "../lib/api";

const SUGGESTED_CATEGORIES = [
  "Food & Beverage",
  "Transportation",
  "Bills & Utilities",
  "Shopping",
  "Entertainment",
  "Health & Medical",
  "Education",
  "Savings Transfer",
];

const STEPS = ["Income", "Kategori Utama", "Tujuan Menabung"];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [currency, setCurrency] = useState("IDR");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [goalName, setGoalName] = useState("");
  const [goalAmount, setGoalAmount] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const { refetchUser } = useAuth();
  const navigate = useNavigate();

  function toggleCategory(category) {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  }

  function goNext() {
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function goBack() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function handleFinish() {
    setIsSubmitting(true);
    setError(null);
    try {
      await api.put("/users/me", {
        monthly_income: monthlyIncome ? Number(monthlyIncome) : 0,
        currency,
      });

      if (goalName && goalAmount) {
        await api.post("/goals", {
          name: goalName,
          target_amount: Number(goalAmount),
        });
      }

      await refetchUser();
      navigate("/", { replace: true });
    } catch {
      setError("Gagal menyimpan data onboarding. Coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-margin-mobile">
      <div className="w-full max-w-[28rem] bg-surface neo-border neo-shadow p-lg">
        {/* Step indicator */}
        <div className="mb-lg flex items-center gap-sm">
          {STEPS.map((label, i) => (
            <div
              key={label}
              className={`h-3 flex-1 neo-border ${i <= step ? "bg-magenta-accent" : "bg-surface-container"}`}
            />
          ))}
        </div>
        <p className="mb-1 font-caption text-caption uppercase tracking-wide text-on-surface-variant">
          Langkah {step + 1} dari {STEPS.length}
        </p>
        <h1 className="mb-lg font-headline-lg-mobile text-headline-lg-mobile text-ink-black">
          {STEPS[step]}
        </h1>

        {step === 0 && (
          <div className="space-y-md">
            <p className="font-body-md text-on-surface-variant">
              Berapa kira-kira pendapatan bulananmu? Ini membantu Fin memberi insight yang relevan.
            </p>
            <div>
              <label className="mb-xs block font-label-bold text-label-bold text-ink-black">
                MATA UANG
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full neo-border p-md font-body-md focus:outline-none focus:neo-shadow-sm transition-all bg-surface"
              >
                <option value="IDR">IDR (Rp)</option>
                <option value="USD">USD ($)</option>
              </select>
            </div>
            <div>
              <label className="mb-xs block font-label-bold text-label-bold text-ink-black">
                PENDAPATAN BULANAN
              </label>
              <input
                type="number"
                min="0"
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(e.target.value)}
                placeholder="6000000"
                className="w-full neo-border p-md font-body-md focus:outline-none focus:neo-shadow-sm transition-all placeholder:text-outline-variant"
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-sm">
            <p className="font-body-md text-on-surface-variant">
              Pilih kategori pengeluaran yang paling relevan denganmu (bisa diubah nanti).
            </p>
            <div className="flex flex-wrap gap-xs">
              {SUGGESTED_CATEGORIES.map((category) => {
                const isSelected = selectedCategories.includes(category);
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => toggleCategory(category)}
                    className={`neo-border rounded-full px-sm py-1 font-label-bold text-label-bold transition-all ${
                      isSelected
                        ? "bg-ink-black text-surface neo-shadow-sm"
                        : "bg-surface text-on-surface hover:bg-surface-variant"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-md">
            <p className="font-body-md text-on-surface-variant">
              Punya target tabungan? Lewati jika belum tahu — bisa ditambah kapan saja di halaman Goals.
            </p>
            <div>
              <label className="mb-xs block font-label-bold text-label-bold text-ink-black">
                NAMA TUJUAN
              </label>
              <input
                type="text"
                value={goalName}
                onChange={(e) => setGoalName(e.target.value)}
                placeholder="Dana Darurat"
                className="w-full neo-border p-md font-body-md focus:outline-none focus:neo-shadow-sm transition-all placeholder:text-outline-variant"
              />
            </div>
            <div>
              <label className="mb-xs block font-label-bold text-label-bold text-ink-black">
                TARGET NOMINAL
              </label>
              <input
                type="number"
                min="0"
                value={goalAmount}
                onChange={(e) => setGoalAmount(e.target.value)}
                placeholder="10000000"
                className="w-full neo-border p-md font-body-md focus:outline-none focus:neo-shadow-sm transition-all placeholder:text-outline-variant"
              />
            </div>
          </div>
        )}

        {error && (
          <div className="mt-md neo-border bg-error-container p-sm flex gap-xs items-start">
            <span className="material-symbols-outlined text-error">error</span>
            <p className="font-caption text-caption text-on-error-container">{error}</p>
          </div>
        )}

        <div className="mt-xl flex justify-between">
          <button
            type="button"
            onClick={goBack}
            disabled={step === 0}
            className="px-md py-sm font-button-text text-button-text text-on-surface-variant disabled:opacity-0"
          >
            Kembali
          </button>
          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={goNext}
              className="bg-primary-container text-on-primary-container font-button-text text-button-text px-lg py-sm neo-border rounded-full neo-shadow-sm active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
            >
              Lanjut
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              disabled={isSubmitting}
              className="bg-primary-container text-on-primary-container font-button-text text-button-text px-lg py-sm neo-border rounded-full neo-shadow-sm active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all disabled:opacity-60"
            >
              {isSubmitting ? "Menyimpan..." : "Selesai"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
