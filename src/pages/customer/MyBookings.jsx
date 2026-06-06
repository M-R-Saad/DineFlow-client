import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FiCalendar } from "react-icons/fi";
import { motion } from "framer-motion";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import BookingCard from "../../components/booking/BookingCard";
import Loader from "../../components/shared/Loader";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function MyBookings() {
  const axiosSecure = useAxiosSecure();

  const { data: bookings, isLoading } = useQuery({
    queryKey: ["myBookings"],
    queryFn: () => axiosSecure.get("/bookings/my").then((r) => r.data.data),
  });

  return (
    <>
      <Helmet><title>My Bookings — DineFlow</title></Helmet>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between mb-6"
        >
          <h1 className="text-2xl font-bold text-[color:var(--text)]">My Bookings</h1>
          <Link
            to="/book-table"
            className="bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] text-slate-950 text-sm font-semibold px-5 py-2 rounded-xl transition-all duration-300 shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)] hover:-translate-y-0.5"
          >
            + New Booking
          </Link>
        </motion.div>

        {isLoading ? (
          <Loader />
        ) : bookings?.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-20 text-[color:var(--text-faint)]"
          >
            <div className="w-20 h-20 rounded-full bg-[color:var(--surface-2)] flex items-center justify-center mx-auto mb-4">
              <FiCalendar size={32} className="opacity-30" />
            </div>
            <p className="font-medium text-lg mb-1">No bookings yet</p>
            <p className="text-sm mb-4">Reserve a table for your next visit</p>
            <Link to="/book-table" className="text-[color:var(--accent)] text-sm hover:underline font-medium">Book a Table</Link>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {bookings.map((booking) => (
              <motion.div key={booking._id} variants={itemVariants}>
                <BookingCard booking={booking} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </>
  );
}
