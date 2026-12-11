export default function TaskStatusBadge({ status }) {
  const colors = {
    Pending: "bg-amber-500/20 text-amber-300",
    Accepted: "bg-sky-500/20 text-sky-300",
    Completed: "bg-emerald-500/20 text-emerald-300",
    Failed: "bg-rose-500/20 text-rose-300",
  };
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${colors[status] || "bg-slate-700"}`}
    >
      {status}
    </span>
  );
}
