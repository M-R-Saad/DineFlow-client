import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

export default function CallToAction() {
  return (
    <section className="relative isolate overflow-hidden py-24">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#f97316] via-[#ea580c] to-orange-700 animate-gradient-bg bg-[length:200%_200%]" />

      {/* Decorative floating elements */}
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-16 right-[10%] h-56 w-56 rounded-full bg-white/10 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 15, 0], x: [0, -15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-20 left-[-5%] h-64 w-64 rounded-full bg-black/10 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-1/2 left-[15%] h-32 w-32 rounded-full bg-white/5 blur-2xl pointer-events-none"
      />

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-white/80 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Don't Miss Out
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            Ready to Dine With Us?
          </h2>
          <p className="text-white/85 text-base md:text-lg mb-8 max-w-lg mx-auto leading-relaxed">
            Book your table or order online — we're ready when you are. Your
            next unforgettable meal is just a click away.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex gap-3 justify-center flex-wrap"
        >
          <Link
            to="/book-table"
            className="group inline-flex items-center gap-2 bg-white text-slate-950 hover:bg-white/90 px-7 py-3 rounded-full font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
          >
            Book a Table
            <FiArrowRight
              size={15}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </Link>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 border-2 border-white/40 text-white hover:bg-white/15 hover:border-white/60 px-7 py-3 rounded-full font-semibold text-sm transition-all duration-300"
          >
            Browse Menu
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
