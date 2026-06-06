import { motion } from "framer-motion";

export default function MenuFilter({ categories, selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {[{ _id: "", name: "All" }, ...categories].map((cat) => (
        <button
          key={cat._id}
          onClick={() => onSelect(cat._id)}
          className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
            selected === cat._id
              ? "text-slate-950 border-transparent shadow-[var(--shadow-accent)]"
              : "bg-[color:var(--surface)] text-[color:var(--text-muted)] border-[color:var(--border)] hover:border-[color:var(--accent)] hover:text-[color:var(--text)]"
          }`}
        >
          {selected === cat._id && (
            <motion.div
              layoutId="filter-active"
              className="absolute inset-0 rounded-full bg-[color:var(--accent)]"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              style={{ zIndex: -1 }}
            />
          )}
          <span className="relative z-10">{cat.name}</span>
        </button>
      ))}
    </div>
  );
}