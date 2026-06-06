import { FiMoon, FiSun } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label="Toggle dark mode"
      aria-pressed={isDark}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--surface-glass-strong)] px-3 py-2 text-xs font-semibold text-[color:var(--text)] shadow-[var(--shadow-md)] backdrop-blur-xl transition-all duration-300 hover:border-[color:var(--accent)] hover:shadow-[var(--shadow-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)]"
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[color:var(--surface-2)] text-[color:var(--text)] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={isDark ? "sun" : "moon"}
            initial={{ y: 16, rotate: -90, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: -16, rotate: 90, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute"
          >
            {isDark ? <FiSun size={14} /> : <FiMoon size={14} />}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="hidden sm:inline">
        {isDark ? "Light" : "Dark"} mode
      </span>
    </motion.button>
  );
}
