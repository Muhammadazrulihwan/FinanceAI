import { useState } from "react";

import ProgressBar from "../components/ProgressBar";

// TODO (Minggu 5): ganti data statis ini dengan GET /budget?month=&year=
// dan hubungkan form ke POST /budget / PUT /budget/{id}.
const BUDGETS = [
  {
    id: 1,
    category: "Housing",
    note: "Mortgage, Insurance, Taxes",
    icon: "home",
    iconBg: "bg-tertiary-fixed",
    spent: 2450,
    limit: 2500,
    tone: "magenta",
    status: { label: "CRITICAL", className: "text-error" },
  },
  {
    id: 2,
    category: "Food",
    note: "Groceries & Dining Out",
    icon: "restaurant",
    iconBg: "bg-secondary-fixed",
    spent: 420,
    limit: 800,
    tone: "tertiary",
    status: { label: "ON TRACK", className: "text-secondary" },
  },
  {
    id: 3,
    category: "Entertainment",
    note: "Streaming, Concerts, Hobbies",
    icon: "movie",
    iconBg: "bg-primary-fixed",
    spent: 285,
    limit: 300,
    tone: "magenta",
    status: { label: "ALERT", className: "text-error" },
  },
];

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export default function Budget() {
  const [categoryName, setCategoryName] = useState("");
  const [monthlyTarget, setMonthlyTarget] = useState("");
  const [justSaved, setJustSaved] = useState(false);

  const totalBudget = BUDGETS.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = BUDGETS.reduce((sum, b) => sum + b.spent, 0);

  function handleSubmit(e) {
    e.preventDefault();
    // TODO (Minggu 5): POST /budget { category: categoryName, limit_amount: monthlyTarget, month, year }
    setJustSaved(true);
    setCategoryName("");
    setMonthlyTarget("");
    setTimeout(() => setJustSaved(false), 2000);
  }

  return (
    <div>
      {/* AI insight banner */}
      <section className="mb-xl">
        <div className="bg-tertiary-container neo-border neo-shadow p-lg relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-tertiary" />
          <div className="flex flex-col md:flex-row gap-lg items-center">
            <div className="bg-ink-black text-tertiary-container p-md rounded-full flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-[40px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                smart_toy
              </span>
            </div>
            <div className="flex-1">
              <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-ink-black mb-xs">
                Strategi Optimasi
              </h2>
              <p className="font-body-lead text-body-lead text-on-tertiary-container max-w-2xl">
                Pengeluaran <span className="font-bold underline decoration-ink-black">Entertainment</span>{" "}
                naik 14% bulan ini. Mengganti subscription kopimu bisa menghemat $45/bulan untuk{" "}
                <span className="font-bold underline decoration-ink-black">dana Housing</span>.
              </p>
            </div>
            <button
              type="button"
              className="bg-ink-black text-surface py-sm px-lg neo-border shadow-[4px_4px_0px_0px_#5cdbfb] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all font-button-text text-button-text"
            >
              Terapkan Strategi
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-start">
        {/* Category budgets */}
        <div className="md:col-span-8 flex flex-col gap-gutter">
          <div className="flex justify-between items-end mb-sm">
            <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-ink-black">
              Alokasi Saat Ini
            </h3>
            <span className="font-label-bold text-label-bold text-on-surface-variant uppercase">
              {new Date().toLocaleDateString("id-ID", { month: "long", year: "numeric" })}
            </span>
          </div>

          {BUDGETS.map((b) => {
            const percent = Math.round((b.spent / b.limit) * 100);
            return (
              <div
                key={b.id}
                className="bg-surface neo-border neo-shadow p-lg group hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[12px_13px_0px_0px_rgba(0,0,0,1)] transition-all"
              >
                <div className="flex justify-between items-center mb-md">
                  <div className="flex items-center gap-sm">
                    <div className={`w-12 h-12 neo-border flex items-center justify-center ${b.iconBg}`}>
                      <span className="material-symbols-outlined">{b.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-button-text text-button-text">{b.category}</h4>
                      <span className="text-caption font-caption text-on-surface-variant">{b.note}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-button-text text-button-text">
                      {formatCurrency(b.spent)} / {formatCurrency(b.limit)}
                    </div>
                    <div className="text-caption font-caption">{percent}% Terpakai</div>
                  </div>
                </div>

                <ProgressBar percent={percent} tone={b.tone} />

                <div className="flex justify-between mt-xs font-label-bold text-label-bold">
                  <span>SISA: {formatCurrency(Math.max(b.limit - b.spent, 0))}</span>
                  <span className={b.status.className}>{b.status.label}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Goal-setting sidebar */}
        <div className="md:col-span-4 sticky top-24">
          <div className="bg-surface neo-border neo-shadow p-lg">
            <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-ink-black mb-md">
              Atur Kategori Baru
            </h3>
            <form className="flex flex-col gap-md" onSubmit={handleSubmit}>
              <div>
                <label className="font-label-bold text-label-bold block mb-xs">NAMA KATEGORI</label>
                <input
                  className="w-full neo-border p-md font-body-md focus:neo-shadow-sm focus:outline-none transition-all placeholder:text-outline-variant"
                  placeholder="cth. Travel"
                  type="text"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                />
              </div>
              <div>
                <label className="font-label-bold text-label-bold block mb-xs">TARGET BULANAN</label>
                <input
                  className="w-full neo-border p-md font-body-md focus:neo-shadow-sm focus:outline-none transition-all placeholder:text-outline-variant"
                  placeholder="0"
                  type="number"
                  min="0"
                  value={monthlyTarget}
                  onChange={(e) => setMonthlyTarget(e.target.value)}
                />
              </div>
              <div className="bg-highlight-yellow p-sm neo-border flex gap-sm items-start">
                <span className="material-symbols-outlined text-ink-black">info</span>
                <p className="text-caption font-caption">
                  Menambah kategori baru akan menyesuaikan sisa anggaran yang belum teralokasi.
                </p>
              </div>
              <button
                className="w-full bg-primary-container text-on-primary-container font-button-text text-button-text py-md neo-border rounded-full neo-shadow active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
                type="submit"
              >
                {justSaved ? "TERSIMPAN!" : "Simpan"}
              </button>
            </form>

            <div className="mt-xl pt-lg border-t-2 border-ink-black">
              <div className="flex justify-between items-center mb-sm">
                <span className="font-label-bold text-label-bold">TOTAL BUDGET</span>
                <span className="font-button-text text-button-text">{formatCurrency(totalBudget)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-label-bold text-label-bold">TOTAL TERPAKAI</span>
                <span className="font-button-text text-button-text text-secondary">
                  {formatCurrency(totalSpent)}
                </span>
              </div>
              <div className="mt-md flex gap-2">
                {BUDGETS.map((b) => (
                  <div
                    key={b.id}
                    className="h-4 neo-border bg-magenta-accent"
                    style={{ flex: b.limit / totalBudget }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
