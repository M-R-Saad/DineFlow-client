import { motion } from "framer-motion";

export default function StatCard({ label, value, icon: Icon, color = "orange", sub }) {
  const colors = {
    orange: "bg-[color:var(--accent-soft)] text-[color:var(--accent)]",
    blue:   "bg-sky-500/15 text-sky-500",
    green:  "bg-emerald-500/15 text-emerald-500",
    purple: "bg-purple-500/15 text-purple-500",
  };

  const glowColors = {
    orange: "hover:shadow-[0_8px_32px_rgba(249,115,22,0.12)]",
    blue:   "hover:shadow-[0_8px_32px_rgba(56,189,248,0.12)]",
    green:  "hover:shadow-[0_8px_32px_rgba(16,163,74,0.12)]",
    purple: "hover:shadow-[0_8px_32px_rgba(168,85,247,0.12)]",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className={`bg-[color:var(--surface)] rounded-2xl p-5 shadow-[var(--shadow-xs)] border border-[color:var(--border)] hover:border-[color:var(--border-glow)] transition-all duration-300 relative overflow-hidden ${glowColors[color]}`}
    >
      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-[40px] opacity-[0.07] pointer-events-none"
        style={{
          background: color === "orange" ? "#f97316" : color === "blue" ? "#38bdf8" : color === "green" ? "#16a34a" : "#a855f7"
        }}
      />
      <div className="flex items-start justify-between mb-3">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${colors[color]} shadow-[var(--shadow-xs)]`}>
          <Icon size={20} />
        </div>
      </div>
      <p className="text-2xl font-bold text-[color:var(--text)]">{value}</p>
      <p className="text-sm text-[color:var(--text-muted)] mt-0.5">{label}</p>
      {sub && <p className="text-xs text-[color:var(--text-faint)] mt-1">{sub}</p>}
    </motion.div>
  );
}