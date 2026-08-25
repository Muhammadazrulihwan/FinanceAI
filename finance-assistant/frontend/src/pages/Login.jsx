import Logo from "../components/Logo";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function Login() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-margin-mobile relative overflow-hidden">
      {/* Decorative offset shapes, on-brand with the neo-brutalist signature */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-tertiary-container neo-border rotate-12 hidden md:block" />
      <div className="absolute bottom-10 right-10 w-28 h-28 bg-magenta-accent neo-border -rotate-6 hidden md:block" />

      <div className="w-full max-w-[24rem] bg-surface neo-border neo-shadow p-lg relative z-10">
        <div className="flex items-center gap-sm mb-md">
          <Logo size={44} />
          <span className="font-headline-lg-mobile text-headline-lg-mobile font-extrabold text-ink-black">
            FinAI
          </span>
        </div>

        <h1 className="font-body-lead text-body-lead font-bold text-ink-black mb-xs">
          Kelola keuangan pribadimu dengan bantuan AI.
        </h1>
        <p className="font-body-md text-on-surface-variant mb-lg">
          Catat pengeluaran, atur budget, dan dapatkan insight personal dari Fin.
        </p>

        {/* Full browser redirect (not fetch) so Google's consent screen can render */}
        <a
          href={`${API_URL}/auth/login`}
          className="flex items-center justify-center gap-sm w-full bg-primary-container text-on-primary-container font-button-text text-button-text py-md neo-border rounded-full neo-shadow active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
        >
          <span className="material-symbols-outlined">login</span>
          Masuk dengan Google
        </a>

        <p className="mt-md text-caption font-caption text-on-surface-variant text-center">
          Dengan masuk, kamu menyetujui penggunaan data keuangan untuk fitur AI di dalam aplikasi.
        </p>
      </div>
    </div>
  );
}
