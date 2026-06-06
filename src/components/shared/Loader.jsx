import { motion } from "framer-motion";

// Full page spinner — branded
export default function Loader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="relative">
        {/* Outer ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 rounded-full border-[3px] border-[color:var(--surface-3)] border-t-[color:var(--accent)]"
        />
        {/* Center glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: [0.8, 1.1, 0.8], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-3 h-3 rounded-full bg-[color:var(--accent)]"
          />
        </div>
      </div>
    </div>
  );
}

// Skeleton for menu cards grid — with shimmer
export function MenuCardSkeleton() {
  return (
    <div className="bg-[color:var(--surface)] rounded-2xl border border-[color:var(--border)] overflow-hidden">
      <div className="h-48 animate-shimmer" />
      <div className="p-4 space-y-2.5">
        <div className="h-3 animate-shimmer rounded-full w-1/3" />
        <div className="h-4 animate-shimmer rounded-full w-3/4" />
        <div className="h-3 animate-shimmer rounded-full w-full" />
        <div className="h-3 animate-shimmer rounded-full w-2/3" />
        <div className="flex justify-between mt-3 pt-1">
          <div className="h-5 animate-shimmer rounded-full w-16" />
          <div className="h-8 w-8 animate-shimmer rounded-xl" />
        </div>
      </div>
    </div>
  );
}

// Skeleton for table rows in admin pages
export function TableRowSkeleton({ cols = 4 }) {
  return (
    <tr>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-5 py-4">
          <div className="h-4 animate-shimmer rounded-full w-3/4" />
        </td>
      ))}
    </tr>
  );
}

// Skeleton for stat cards on dashboard
export function StatCardSkeleton() {
  return (
    <div className="bg-[color:var(--surface)] rounded-2xl p-5 shadow-[var(--shadow-xs)] border border-[color:var(--border)]">
      <div className="w-10 h-10 animate-shimmer rounded-xl mb-3" />
      <div className="h-7 animate-shimmer rounded-full w-24 mb-2" />
      <div className="h-3 animate-shimmer rounded-full w-32" />
    </div>
  );
}
