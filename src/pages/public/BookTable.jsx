import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import BookingForm from "../../components/booking/BookingForm";

export default function BookTable() {
  return (
    <>
      <Helmet>
        <title>Book a Table — DineFlow</title>
      </Helmet>

      {/* Header */}
      <div className="relative overflow-hidden py-16 text-center">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[color:var(--surface-2)] to-[color:var(--bg)]" />
        <div className="absolute -top-16 left-[30%] w-48 h-48 bg-[color:var(--accent-soft)] rounded-full blur-[80px] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[color:var(--accent)] text-sm font-semibold uppercase tracking-[0.2em] mb-2">
            Reservation
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-[color:var(--text)] mb-2">
            Reserve Your Table
          </h1>
          <p className="text-[color:var(--text-muted)] text-sm">
            Choose your date, time and we'll have it ready for you
          </p>
        </motion.div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="bg-[color:var(--surface)] rounded-2xl shadow-[var(--shadow-md)] border border-[color:var(--border)] p-6 md:p-8 relative overflow-hidden"
        >
          {/* Accent top line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[color:var(--accent)] to-transparent opacity-50" />
          <BookingForm />
        </motion.div>
      </div>
    </>
  );
}
