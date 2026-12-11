import { useEffect } from "react";

export default function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  const colors = {
    success: "bg-emerald-500/20 border-emerald-500 text-emerald-300",
    error: "bg-rose-500/20 border-rose-500 text-rose-300",
    info: "bg-sky-500/20 border-sky-500 text-sky-300",
  };

  return (
    <div className="fixed top-4 right-4 z-50 animate-toast-in">
      <div
        className={`flex items-center gap-3 rounded-lg border px-4 py-3 shadow-lg ${colors[type]}`}
      >
        <span className="text-sm font-medium">{message}</span>
        <button
          onClick={onClose}
          className="text-lg leading-none opacity-70 hover:opacity-100"
        >
          ×
        </button>
      </div>
    </div>
  );
}
