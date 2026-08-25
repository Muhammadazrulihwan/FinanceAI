import { useState } from "react";

// TODO (Minggu 7): hubungkan ke POST /ai/chat, simpan/ambil riwayat dari
// ChatHistory backend, dan render markdown jika respons AI memerlukannya.
const SUGGESTED_PROMPTS = ["Analisis Netflix", "Bantuan pajak", "Kenapa pengeluaranku naik?"];

export default function Chat() {
  const [messages, setMessages] = useState([
    { id: 1, role: "assistant", text: "Halo! Aku sudah memantau aktivitas keuanganmu terbaru." },
    {
      id: 2,
      role: "assistant",
      highlight: true,
      text: "Berdasarkan pola belanjamu, kamu bisa menghemat $200 lebih bulan ini!",
    },
    {
      id: 3,
      role: "assistant",
      text: 'Mau aku alokasikan ke "Emergency Fund" atau "Investment Bucket"?',
    },
  ]);
  const [draft, setDraft] = useState("");

  function handleSend(e) {
    e.preventDefault();
    if (!draft.trim()) return;
    setMessages((prev) => [...prev, { id: Date.now(), role: "user", text: draft }]);
    setDraft("");
    // TODO: panggil POST /ai/chat dan append balasan assistant di sini.
  }

  return (
    <div className="flex h-[calc(100vh-160px)] md:h-[calc(100vh-128px)] flex-col">
      <div className="mb-md">
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-ink-black">Chat dengan Fin</h1>
        <p className="font-body-md text-on-surface-variant">Tanya apa saja soal keuangan pribadimu.</p>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar bg-surface neo-border p-md flex flex-col gap-md">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`max-w-[80%] neo-border p-sm neo-shadow-sm ${
              m.role === "user"
                ? "self-end bg-secondary-fixed"
                : m.highlight
                  ? "bg-primary-container ml-lg"
                  : "bg-surface-container-lowest"
            }`}
          >
            <p className={`font-body-md text-ink-black ${m.highlight ? "font-bold" : ""}`}>{m.text}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="mt-md flex flex-col gap-xs">
        <div className="relative">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Tanya FinAI..."
            className="w-full neo-border p-sm pr-12 focus:outline-none neo-shadow-sm focus:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all"
          />
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2">
            <span className="material-symbols-outlined text-ink-black">send</span>
          </button>
        </div>
        <div className="flex gap-xs overflow-x-auto pb-xs">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => setDraft(prompt)}
              className="whitespace-nowrap neo-border px-xs py-1 text-caption font-label-bold hover:bg-surface-variant"
            >
              {prompt}
            </button>
          ))}
        </div>
      </form>
    </div>
  );
}
