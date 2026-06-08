import { Outlet, Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex bg-[color:var(--bg)] relative overflow-hidden">
      {/* Decorative background orbs */}
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="fixed top-[-10%] left-[-5%] w-96 h-96 bg-[color:var(--accent)] rounded-full blur-[180px] opacity-[0.08] pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="fixed bottom-[-10%] right-[-5%] w-80 h-80 bg-[color:var(--accent-2)] rounded-full blur-[160px] opacity-[0.06] pointer-events-none"
      />

      {/* Left brand panel — desktop only */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center relative">
        <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--accent)] via-orange-500 to-[color:var(--accent-strong)]" />
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
            backgroundSize: "20px 20px",
          }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 text-center px-12"
        >
          <Link to="/" className="inline-flex items-center gap-3 mb-8">
            <img
              src="/df_logo_bg_removed.png"
              alt="DineFlow logo"
              className="h-20 -ml-3 w-auto drop-shadow-lg brightness-0 invert"
            />
            <img
              src="/df_name_bg_removed.png"
              alt="DineFlow"
              className="h-13 -ml-5 w-auto drop-shadow-lg brightness-0 invert"
            />
          </Link>
          <p className="text-white/70 text-lg leading-relaxed max-w-sm mx-auto mb-8">
            Great food, seamless experience. Your next unforgettable meal starts here.
          </p>
          {/* Floating food elements */}
          <div className="flex justify-center gap-6">
            {["🍛", "🥗", "🍰", "☕"].map((emoji, i) => (
              <motion.div
                key={emoji}
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeInOut",
                }}
                className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-2xl shadow-lg"
              >
                {emoji}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <Link to="/" className="lg:hidden inline-flex items-center gap-2 mb-6">
            <img
              src="/df_logo_bg_removed.png"
              alt="DineFlow logo"
              className="h-9 w-auto"
            />
            <img
              src="/df_name_bg_removed.png"
              alt="DineFlow"
              className="h-7 w-auto"
            />
          </Link>

          <div className="bg-[color:var(--surface)] rounded-2xl border border-[color:var(--border)] shadow-[var(--shadow-lg)] p-8 relative overflow-hidden">
            {/* Accent top line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[color:var(--accent)] to-transparent opacity-50" />
            <Outlet />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
