import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function AuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [error, setError] = useState(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    async function handleCallback() {
      const accessToken = searchParams.get("access_token");
      const refreshToken = searchParams.get("refresh_token");
      const isNewUser = searchParams.get("is_new_user") === "true";

      if (!accessToken || !refreshToken) {
        setError("Login gagal: token tidak ditemukan.");
        return;
      }

      try {
        await login(accessToken, refreshToken);
        navigate(isNewUser ? "/onboarding" : "/", { replace: true });
      } catch {
        setError("Login gagal saat memuat profil. Coba lagi.");
      }
    }

    handleCallback();
  }, [searchParams, login, navigate]);

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="max-w-[24rem] rounded-2xl bg-white p-8 text-center shadow-sm">
          <p className="text-sm text-red-600">{error}</p>
          <a href="/login" className="mt-4 inline-block text-sm text-slate-900 underline">
            Kembali ke halaman login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <p className="text-sm text-slate-500">Menyelesaikan proses login...</p>
    </div>
  );
}
