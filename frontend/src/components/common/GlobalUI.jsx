import { useEffect, useState } from "react";

export function GlobalSpinner() {
  const [loadingCount, setLoadingCount] = useState(0);

  useEffect(() => {
    const start = () => setLoadingCount((c) => c + 1);
    const stop = () => setLoadingCount((c) => Math.max(0, c - 1));

    window.addEventListener("app:loading-start", start);
    window.addEventListener("app:loading-stop", stop);

    return () => {
      window.removeEventListener("app:loading-start", start);
      window.removeEventListener("app:loading-stop", stop);
    };
  }, []);

  if (loadingCount === 0) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-emerald-400"></div>
        <p className="text-sm font-medium text-emerald-300">Loading...</p>
      </div>
    </div>
  );
}

export function GlobalToast() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handleToast = (e) => {
      const { message, type = "success" } = e.detail;
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3000);
    };

    window.addEventListener("app:toast", handleToast);
    return () => window.removeEventListener("app:toast", handleToast);
  }, []);

  if (toasts.length === 0) return null;

  const colors = {
    success: "bg-emerald-500/20 border-emerald-500 text-emerald-300",
    error: "bg-rose-500/20 border-rose-500 text-rose-300",
    info: "bg-sky-500/20 border-sky-500 text-sky-300",
  };

  return (
    <div className="fixed top-5 right-5 z-[110] flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`animate-toast-in flex items-center gap-3 rounded-lg border px-4 py-3 shadow-lg ${colors[t.type]}`}
        >
          <span className="text-sm font-medium">{t.message}</span>
          <button
            onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
            className="text-lg leading-none opacity-70 hover:opacity-100"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

export const showPopup = (message, type = "success") => {
  window.dispatchEvent(new CustomEvent("app:toast", { detail: { message, type } }));
};
