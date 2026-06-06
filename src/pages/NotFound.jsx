import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { FiArrowLeft, FiHome } from "react-icons/fi";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <>
      <Helmet><title>404 — Page Not Found</title></Helmet>
      <div className="min-h-screen px-4 py-16 flex items-center justify-center bg-[color:var(--bg)] text-[color:var(--text)] relative overflow-hidden">
        {/* Animated background elements */}
        <motion.div
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="fixed top-[-10%] right-[-5%] w-80 h-80 bg-[color:var(--accent)] rounded-full blur-[180px] opacity-[0.08] pointer-events-none"
        />
        <motion.div
          animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="fixed bottom-[-10%] left-[-5%] w-64 h-64 bg-[color:var(--accent-2)] rounded-full blur-[160px] opacity-[0.06] pointer-events-none"
        />

        {/* Floating food emojis */}
        {["🍕", "🍔", "🍣", "🥗", "🍰", "☕"].map((emoji, i) => (
          <motion.div
            key={emoji}
            animate={{
              y: [0, -15 - i * 3, 0],
              rotate: [0, 10 - i * 3, 0],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.6,
              ease: "easeInOut",
            }}
            className="fixed text-3xl opacity-[0.08] pointer-events-none select-none"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
          >
            {emoji}
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] px-8 py-12 text-center shadow-[var(--shadow-lg)]"
        >
          {/* Accent top line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[color:var(--accent)] to-transparent opacity-50" />

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 20 }}
            className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[color:var(--accent-soft)] to-[color:var(--surface-2)] text-3xl shadow-[var(--shadow-xs)]"
          >
            🍽️
          </motion.div>

          <p className="text-xs uppercase tracking-[0.35em] text-[color:var(--text-faint)] mb-2">
            Error
          </p>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-6xl md:text-7xl font-black gradient-text mb-2"
          >
            404
          </motion.h1>

          <h2 className="text-xl font-semibold text-[color:var(--text)] mb-2">
            Page not found
          </h2>
          <p className="text-sm md:text-base text-[color:var(--text-muted)] max-w-sm mx-auto leading-relaxed">
            Looks like this page went off the menu. Let's get you back to
            something delicious.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(-1)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] px-5 py-2.5 text-sm font-semibold text-[color:var(--text)] transition-all duration-200 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] w-full sm:w-auto"
            >
              <FiArrowLeft size={14} /> Go Back
            </motion.button>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[color:var(--accent)] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-[color:var(--accent-strong)] shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)] w-full sm:w-auto"
              >
                <FiHome size={14} /> Back to Home
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </>
  );
}
