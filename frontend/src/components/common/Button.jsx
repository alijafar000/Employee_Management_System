export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const variants = {
    primary: "bg-emerald-400 text-slate-950 hover:bg-emerald-300",
    danger: "bg-rose-500 text-white hover:bg-rose-400",
    outline: "border border-slate-600 text-slate-200 hover:bg-slate-800",
  };

  return (
    <button
      {...props}
      className={`rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
