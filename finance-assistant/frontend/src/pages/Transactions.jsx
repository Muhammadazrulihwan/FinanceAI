import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../lib/api";

// TODO (Minggu 9): weekly chart & pie kategori di bawah masih statis,
// akan diganti hasil agregasi nyata saat endpoint dashboard analytics siap.
const WEEKLY = [
  { label: "Week 1", planned: 75, actual: 85 },
  { label: "Week 2", planned: 50, actual: 40 },
  { label: "Week 3", planned: 80, actual: 95 },
  { label: "Week 4", planned: 66, actual: 75 },
];

const TOP_CATEGORIES_DEMO = [
  { label: "Housing", amount: 1200, dotClass: "bg-secondary-container" },
  { label: "Entertainment", amount: 640, dotClass: "bg-magenta-accent" },
  { label: "Grocery", amount: 310, dotClass: "bg-tertiary-container" },
];

const PAGE_SIZE = 8;

const CATEGORY_ICONS = {
  "Food & Beverage": "fastfood",
  Transportation: "local_gas_station",
  Shopping: "shopping_bag",
  "Bills & Utilities": "receipt_long",
  Entertainment: "movie",
  "Health & Medical": "health_and_safety",
  Education: "school",
  Travel: "flight_takeoff",
  "Savings Transfer": "savings",
  Investment: "trending_up",
  Income: "payments",
  Others: "category",
};

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export default function Transactions() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [page, setPage] = useState(1);

  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    api
      .get("/transactions/categories")
      .then(({ data }) => setCategories(data))
      .catch(() => setCategories([]));
  }, []);

  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    let isCancelled = false;

    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const { data } = await api.get("/transactions/", {
          params: {
            category: categoryFilter || undefined,
            date_from: dateFrom || undefined,
            date_to: dateTo || undefined,
            page,
            page_size: PAGE_SIZE,
          },
        });
        if (!isCancelled) {
          setItems(data.items);
          setTotal(data.total);
        }
      } catch {
        if (!isCancelled) setError("Gagal memuat transaksi. Coba muat ulang halaman.");
      } finally {
        if (!isCancelled) setIsLoading(false);
      }
    }

    load();
    return () => {
      isCancelled = true;
    };
  }, [categoryFilter, dateFrom, dateTo, page, refreshTick]);

  // Filters changing should reset back to page 1.
  function handleFilterChange(setter) {
    return (value) => {
      setter(value);
      setPage(1);
    };
  }

  async function handleDelete(id) {
    if (!window.confirm("Hapus transaksi ini?")) return;
    setDeletingId(id);
    try {
      await api.delete(`/transactions/${id}`);
      // If we just deleted the last item on a page beyond page 1, step back;
      // otherwise bump refreshTick to re-run the fetch effect with the same filters.
      if (items.length === 1 && page > 1) {
        setPage((p) => p - 1);
      } else {
        setRefreshTick((t) => t + 1);
      }
    } catch {
      setError("Gagal menghapus transaksi.");
    } finally {
      setDeletingId(null);
    }
  }

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div>
      <div className="mb-xl flex flex-col md:flex-row md:items-end md:justify-between gap-md">
        <div>
          <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-ink-black mb-xs">
            Transaksi
          </h1>
          <p className="font-body-lead text-body-lead text-on-surface-variant">
            Catat dan pantau semua pemasukan & pengeluaranmu.
          </p>
        </div>
        <div className="flex gap-sm">
          <button
            type="button"
            disabled
            title="Upload CSV/Excel — Minggu 4"
            className="bg-surface neo-border px-md py-sm neo-shadow-sm font-button-text text-button-text flex items-center gap-xs opacity-50 cursor-not-allowed"
          >
            <span className="material-symbols-outlined">upload_file</span>
            Upload CSV
          </button>
          <Link
            to="/transactions/new"
            className="bg-primary-container neo-border px-md py-sm neo-shadow-sm font-button-text text-button-text active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center gap-xs"
          >
            <span className="material-symbols-outlined">add</span>
            Tambah Transaksi
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-gutter">
        {/* Weekly bar chart (demo) */}
        <div className="col-span-12 lg:col-span-8 bg-surface neo-border p-md md:p-lg neo-shadow">
          <div className="flex justify-between items-center mb-lg">
            <h2 className="font-label-bold text-label-bold text-ink-black uppercase tracking-wider">
              Pengeluaran Mingguan
            </h2>
            <div className="flex gap-xs">
              <span className="flex items-center gap-1 text-caption font-caption">
                <div className="w-3 h-3 bg-secondary-container neo-border" /> Rencana
              </span>
              <span className="flex items-center gap-1 text-caption font-caption">
                <div className="w-3 h-3 bg-magenta-accent neo-border" /> Aktual
              </span>
            </div>
          </div>
          <div className="h-64 flex items-end gap-sm md:gap-lg px-2 border-b-2 border-ink-black pt-8">
            {WEEKLY.map((w) => (
              <div key={w.label} className="flex-grow h-full flex items-end gap-2">
                <div
                  className="w-full bg-secondary-fixed border-x-2 border-t-2 border-ink-black"
                  style={{ height: `${w.planned}%` }}
                />
                <div
                  className="w-full bg-magenta-accent border-x-2 border-t-2 border-ink-black"
                  style={{ height: `${w.actual}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-xs font-caption text-caption text-on-surface-variant">
            {WEEKLY.map((w) => (
              <span key={w.label}>{w.label}</span>
            ))}
          </div>
        </div>

        {/* Top categories pie (demo) */}
        <div className="col-span-12 lg:col-span-4 bg-surface neo-border p-md md:p-lg neo-shadow">
          <h2 className="font-label-bold text-label-bold text-ink-black mb-lg uppercase tracking-wider">
            Kategori Teratas
          </h2>
          <div className="relative w-48 h-48 mx-auto mb-lg">
            <div
              className="absolute inset-0 rounded-full border-4 border-ink-black overflow-hidden"
              style={{ background: "conic-gradient(#57fbaa 0% 45%, #DD40CD 45% 75%, #5cdbfb 75% 100%)" }}
            />
            <div className="absolute inset-8 bg-surface rounded-full border-2 border-ink-black flex items-center justify-center">
              <span className="font-label-bold text-label-bold text-center">
                68% <br />
                <small className="text-[10px] uppercase">Terpakai</small>
              </span>
            </div>
          </div>
          <div className="space-y-sm">
            {TOP_CATEGORIES_DEMO.map((cat) => (
              <div key={cat.label} className="flex justify-between items-center">
                <div className="flex items-center gap-xs">
                  <div className={`w-3 h-3 ${cat.dotClass} border border-ink-black`} />
                  <span className="text-caption font-caption">{cat.label}</span>
                </div>
                <span className="font-label-bold text-label-bold">{formatCurrency(cat.amount)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Real transaction list */}
        <div className="col-span-12">
          <div className="flex flex-wrap items-end justify-between gap-md mb-md">
            <h2 className="font-label-bold text-label-bold text-ink-black uppercase tracking-wider">
              Riwayat Transaksi
            </h2>
            <div className="flex flex-wrap gap-sm">
              <select
                value={categoryFilter}
                onChange={(e) => handleFilterChange(setCategoryFilter)(e.target.value)}
                className="neo-border px-sm py-1 font-caption text-caption bg-surface"
              >
                <option value="">Semua Kategori</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => handleFilterChange(setDateFrom)(e.target.value)}
                className="neo-border px-sm py-1 font-caption text-caption bg-surface"
              />
              <input
                type="date"
                value={dateTo}
                onChange={(e) => handleFilterChange(setDateTo)(e.target.value)}
                className="neo-border px-sm py-1 font-caption text-caption bg-surface"
              />
            </div>
          </div>

          {error && (
            <div className="neo-border bg-error-container p-sm mb-md flex gap-xs items-start">
              <span className="material-symbols-outlined text-error">error</span>
              <p className="font-caption text-caption text-on-error-container">{error}</p>
            </div>
          )}

          {isLoading ? (
            <p className="font-body-md text-on-surface-variant">Memuat transaksi...</p>
          ) : items.length === 0 ? (
            <div className="bg-surface neo-border p-lg text-center">
              <p className="font-body-md text-on-surface-variant">Belum ada transaksi.</p>
            </div>
          ) : (
            <div className="space-y-sm">
              {items.map((tx) => (
                <div
                  key={tx.id}
                  className="bg-surface neo-border p-sm neo-shadow-sm hover:border-magenta-accent transition-colors"
                >
                  <div className="flex items-center gap-md">
                    <div className="w-12 h-12 neo-border bg-surface-container-highest flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-ink-black">
                        {CATEGORY_ICONS[tx.category] || "category"}
                      </span>
                    </div>
                    <div className="flex-grow min-w-0">
                      <p className="font-label-bold text-label-bold text-ink-black truncate">
                        {tx.category}
                      </p>
                      <p className="text-caption text-on-surface-variant truncate">
                        {tx.date} {tx.description ? `• ${tx.description}` : ""}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p
                        className={`font-label-bold text-label-bold ${
                          tx.type === "expense" ? "text-error-red" : "text-secondary"
                        }`}
                      >
                        {tx.type === "expense" ? "-" : "+"}
                        {formatCurrency(tx.amount)}
                      </p>
                    </div>
                    <div className="flex gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => navigate(`/transactions/${tx.id}/edit`)}
                        className="p-2 neo-border bg-surface hover:bg-surface-variant"
                        title="Edit"
                      >
                        <span className="material-symbols-outlined text-base">edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(tx.id)}
                        disabled={deletingId === tx.id}
                        className="p-2 neo-border bg-surface hover:bg-error-container disabled:opacity-50"
                        title="Hapus"
                      >
                        <span className="material-symbols-outlined text-base">delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-md flex items-center justify-center gap-sm">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-sm py-1 neo-border bg-surface disabled:opacity-40 font-caption text-caption"
              >
                ← Sebelumnya
              </button>
              <span className="font-caption text-caption text-on-surface-variant">
                Halaman {page} dari {totalPages}
              </span>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-sm py-1 neo-border bg-surface disabled:opacity-40 font-caption text-caption"
              >
                Selanjutnya →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
