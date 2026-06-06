const STATUS_STYLES = {
  pending: "bg-amber-500/15 text-amber-600 border border-amber-500/30",
  confirmed: "bg-sky-500/15 text-sky-500 border border-sky-500/30",
  preparing: "bg-purple-500/15 text-purple-500 border border-purple-500/30",
  ready: "bg-indigo-500/15 text-indigo-500 border border-indigo-500/30",
  out_for_delivery: "bg-cyan-500/15 text-cyan-500 border border-cyan-500/30",
  delivered: "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30",
  cancelled: "bg-red-500/15 text-red-500 border border-red-500/30",
};

const STATUS_LABELS = {
  pending: "Pending",
  confirmed: "Confirmed",
  preparing: "Preparing",
  ready: "Ready",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default function OrderStatusBadge({ status }) {
  return (
    <span
      className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${
        STATUS_STYLES[status] || "bg-[color:var(--surface-2)] text-[color:var(--text-muted)] border border-[color:var(--border)]"
      }`}
    >
      {STATUS_LABELS[status] || status}
    </span>
  );
}
  