import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../lib/api";

const TYPE_OPTIONS = [
  { value: "expense", label: "Pengeluaran" },
  { value: "income", label: "Pemasukan" },
];

export default function TransactionForm() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));

  const [isLoading, setIsLoading] = useState(isEditMode);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Load category suggestions (shared with AI auto-categorization, see instruction.md).
  useEffect(() => {
    api
      .get("/transactions/categories")
      .then(({ data }) => setCategories(data))
      .catch(() => setCategories([]));
  }, []);

  // Prefill the form when editing an existing transaction.
  useEffect(() => {
    if (!isEditMode) return;
    api
      .get(`/transactions/${id}`)
      .then(({ data }) => {
        setAmount(String(data.amount));
        setType(data.type);
        setCategory(data.category);
        setDescription(data.description || "");
        setDate(data.date);
      })
      .catch(() => setError("Transaksi tidak ditemukan."))
      .finally(() => setIsLoading(false));
  }, [id, isEditMode]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!amount || Number(amount) <= 0) {
      setError("Nominal harus lebih dari 0.");
      return;
    }
    if (!category.trim()) {
      setError("Kategori wajib diisi.");
      return;
    }

    setIsSubmitting(true);
    const payload = {
      amount: Number(amount),
      type,
      category: category.trim(),
      description: description.trim() || null,
      date,
    };

    try {
      if (isEditMode) {
        await api.put(`/transactions/${id}`, payload);
      } else {
        await api.post("/transactions/", payload);
      }
      navigate("/transactions", { replace: true });
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(typeof detail === "string" ? detail : "Gagal menyimpan transaksi. Coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className="font-body-md text-on-surface-variant">Memuat...</p>
      </div>
    );
  }

  return (
    <div className="max-w-[32rem]">
      <button
        type="button"
        onClick={() => navigate("/transactions")}
        className="mb-md flex items-center gap-xs font-label-bold text-label-bold text-on-surface-variant hover:text-ink-black"
      >
        <span className="material-symbols-outlined">arrow_back</span>
        Kembali
      </button>

      <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-ink-black mb-lg">
        {isEditMode ? "Edit Transaksi" : "Tambah Transaksi"}
      </h1>

      <form onSubmit={handleSubmit} className="bg-surface neo-border neo-shadow p-lg flex flex-col gap-md">
        <div>
          <label className="mb-xs block font-label-bold text-label-bold text-ink-black">JENIS</label>
          <div className="flex gap-sm">
            {TYPE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setType(opt.value)}
                className={`flex-1 neo-border py-sm font-button-text text-button-text transition-all ${
                  type === opt.value
                    ? "bg-ink-black text-surface neo-shadow-sm"
                    : "bg-surface text-on-surface hover:bg-surface-variant"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-xs block font-label-bold text-label-bold text-ink-black">NOMINAL</label>
          <input
            type="number"
            min="0"
            step="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            className="w-full neo-border p-md font-body-md focus:outline-none focus:neo-shadow-sm transition-all placeholder:text-outline-variant"
          />
        </div>

        <div>
          <label className="mb-xs block font-label-bold text-label-bold text-ink-black">KATEGORI</label>
          <input
            type="text"
            list="category-suggestions"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Pilih atau ketik kategori"
            className="w-full neo-border p-md font-body-md focus:outline-none focus:neo-shadow-sm transition-all placeholder:text-outline-variant"
          />
          <datalist id="category-suggestions">
            {categories.map((cat) => (
              <option key={cat} value={cat} />
            ))}
          </datalist>
        </div>

        <div>
          <label className="mb-xs block font-label-bold text-label-bold text-ink-black">TANGGAL</label>
          <input
            type="date"
            value={date}
            max={new Date().toISOString().slice(0, 10)}
            onChange={(e) => setDate(e.target.value)}
            className="w-full neo-border p-md font-body-md focus:outline-none focus:neo-shadow-sm transition-all"
          />
        </div>

        <div>
          <label className="mb-xs block font-label-bold text-label-bold text-ink-black">
            CATATAN (opsional)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="cth. Makan siang dengan tim"
            rows={3}
            className="w-full neo-border p-md font-body-md focus:outline-none focus:neo-shadow-sm transition-all placeholder:text-outline-variant resize-none"
          />
        </div>

        {error && (
          <div className="neo-border bg-error-container p-sm flex gap-xs items-start">
            <span className="material-symbols-outlined text-error">error</span>
            <p className="font-caption text-caption text-on-error-container">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary-container text-on-primary-container font-button-text text-button-text py-md neo-border rounded-full neo-shadow active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all disabled:opacity-60"
        >
          {isSubmitting ? "Menyimpan..." : isEditMode ? "Simpan Perubahan" : "Tambah Transaksi"}
        </button>
      </form>
    </div>
  );
}
