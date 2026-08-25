import { Link } from "react-router-dom";

import ProgressBar from "../components/ProgressBar";
import { useAuth } from "../context/AuthContext";

// TODO (Minggu 9): ganti seluruh data statis di bawah dengan hasil agregasi
// dari GET /transactions, GET /budget, GET /goals.
const SUMMARY = {
  netWorth: 124592.8,
  monthChangePercent: 12.4,
  readyToInvest: 4200,
};

const TOP_EXPENSE_CATEGORIES = [
  { label: "Housing", amount: 1850 },
  { label: "Food & Dining", amount: 642 },
  { label: "Transport", amount: 210 },
];

const RECENT_TRANSACTIONS = [
  { id: 1, name: "Apple Subscription", amount: -14.99 },
  { id: 2, name: "Starbucks Coffee", amount: -6.5 },
  { id: 3, name: "Whole Foods Market", amount: -156.2 },
];

const SAVINGS_GOAL = {
  name: "Emergency Fund",
  current: 17000,
  target: 20000,
};

const PORTFOLIO = [
  { label: "Crypto 15%", className: "bg-tertiary-container" },
  { label: "Stocks 60%", className: "bg-primary-container" },
  { label: "Bonds 25%", className: "bg-secondary-fixed" },
];

function formatCurrency(value, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}

export default function Dashboard() {
  const { user } = useAuth();
  const savingsPercent = Math.round((SAVINGS_GOAL.current / SAVINGS_GOAL.target) * 100);

  return (
    <div>
      <div className="mb-lg">
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-ink-black">
          Halo, {user?.name?.split(" ")[0] || "there"} 👋
        </h1>
        <p className="font-body-lead text-body-lead text-on-surface-variant">
          Ini ringkasan keuanganmu bulan ini.
        </p>
      </div>

      {/* Hero: net worth */}
      <section className="mb-xl">
        <div className="bg-surface neo-border neo-shadow p-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 h-full w-1/3 bg-tertiary opacity-10 -mr-12 -skew-x-12" />
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-md">
            <div>
              <h2 className="font-label-bold text-label-bold text-on-surface-variant mb-xs">
                TOTAL NET WORTH
              </h2>
              <p className="font-display-hero-mobile md:font-display-hero text-display-hero-mobile md:text-display-hero text-ink-black">
                {formatCurrency(SUMMARY.netWorth)}
              </p>
            </div>
            <div className="flex flex-col gap-xs items-start md:items-end w-full md:w-auto">
              <div className="flex items-center gap-xs text-secondary font-label-bold">
                <span className="material-symbols-outlined">trending_up</span>
                <span>+{SUMMARY.monthChangePercent}% bulan ini</span>
              </div>
              <div className="bg-highlight-yellow neo-border px-md py-xs neo-shadow-sm">
                <span className="font-label-bold text-label-bold text-ink-black">
                  SIAP DIINVESTASIKAN: {formatCurrency(SUMMARY.readyToInvest)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter">
        {/* Expenses */}
        <div className="lg:col-span-8 bg-surface neo-border neo-shadow p-md flex flex-col gap-md">
          <div className="flex justify-between items-center border-b-2 border-ink-black pb-xs">
            <h3 className="font-headline-lg-mobile text-headline-lg-mobile font-bold">
              Pengeluaran Bulan Ini
            </h3>
            <span className="material-symbols-outlined text-ink-black">receipt_long</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            {TOP_EXPENSE_CATEGORIES.map((cat) => (
              <div key={cat.label} className="neo-border p-sm neo-shadow-sm bg-surface-container-lowest">
                <span className="font-label-bold text-label-bold text-on-surface-variant">
                  {cat.label}
                </span>
                <p className="font-headline-lg-mobile text-headline-lg-mobile font-extrabold">
                  {formatCurrency(cat.amount)}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col mt-md">
            {RECENT_TRANSACTIONS.map((tx) => (
              <div
                key={tx.id}
                className="p-xs hover:bg-surface-container-high transition-colors border-b-2 border-ink-black flex justify-between items-center group"
              >
                <div className="flex items-center gap-xs">
                  <div className="w-1 h-6 bg-magenta-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="font-label-bold">{tx.name}</span>
                </div>
                <span className="font-button-text">{formatCurrency(tx.amount)}</span>
              </div>
            ))}
          </div>
          <Link
            to="/transactions"
            className="self-end font-label-bold text-label-bold text-primary hover:underline"
          >
            Lihat semua transaksi →
          </Link>
        </div>

        {/* Savings goal mini */}
        <div className="lg:col-span-4 bg-surface neo-border neo-shadow p-md flex flex-col gap-md">
          <div className="flex justify-between items-center border-b-2 border-ink-black pb-xs">
            <h3 className="font-headline-lg-mobile text-headline-lg-mobile font-bold">
              Tujuan Menabung
            </h3>
            <span className="material-symbols-outlined text-secondary">savings</span>
          </div>
          <div className="flex flex-col gap-xs">
            <div className="flex justify-between font-label-bold">
              <span>{SAVINGS_GOAL.name}</span>
              <span>{savingsPercent}%</span>
            </div>
            <ProgressBar percent={savingsPercent} tone="secondary" />
            <p className="font-caption text-caption text-on-surface-variant">
              {formatCurrency(SAVINGS_GOAL.current)} / {formatCurrency(SAVINGS_GOAL.target)}
            </p>
          </div>
          <div className="mt-auto neo-border p-sm bg-highlight-yellow neo-shadow-sm">
            <p className="font-label-bold text-ink-black">
              AI TIP: Kamu 2 bulan lebih cepat dari rencana!
            </p>
          </div>
          <Link
            to="/goals"
            className="self-end font-label-bold text-label-bold text-primary hover:underline"
          >
            Kelola goals →
          </Link>
        </div>

        {/* Investments overview */}
        <div className="lg:col-span-12 bg-surface-container-lowest neo-border neo-shadow p-md flex flex-col md:flex-row gap-lg">
          <div className="w-full md:w-1/3 flex flex-col gap-sm">
            <div className="border-l-4 border-tertiary-container pl-sm">
              <h3 className="font-headline-lg-mobile text-headline-lg-mobile font-bold">
                Investasi
              </h3>
              <p className="font-body-md text-on-surface-variant">Diversifikasi portofolio</p>
            </div>
            <div className="flex flex-wrap gap-xs">
              {PORTFOLIO.map((p) => (
                <span
                  key={p.label}
                  className={`${p.className} text-ink-black neo-border rounded-full px-sm py-1 font-label-bold`}
                >
                  {p.label}
                </span>
              ))}
            </div>
            <p className="font-caption text-caption text-on-surface-variant">
              Fitur rekomendasi instrumen investasi tersedia di roadmap berikutnya.
            </p>
          </div>
          <div className="w-full md:w-2/3 h-48 neo-border bg-surface relative">
            <div className="absolute inset-0 flex items-end px-md pb-xs gap-xs">
              <div className="w-full bg-secondary-container neo-border h-[40%] neo-shadow-sm" />
              <div className="w-full bg-tertiary-container neo-border h-[60%] neo-shadow-sm" />
              <div className="w-full bg-primary-container neo-border h-[55%] neo-shadow-sm" />
              <div className="w-full bg-secondary-container neo-border h-[80%] neo-shadow-sm" />
              <div className="w-full bg-magenta-accent neo-border h-[95%] neo-shadow-sm" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
