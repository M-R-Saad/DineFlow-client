import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FiCalendar, FiClock, FiUsers, FiMapPin, FiX } from "react-icons/fi";
import { motion } from "framer-motion";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { formatDate } from "../../utils/formatDate";

const STATUS_STYLES = {
  pending: "bg-amber-500/15 text-amber-600 border border-amber-500/30",
  confirmed: "bg-emerald-500/15 text-emerald-600 border border-emerald-500/30",
  cancelled: "bg-red-500/15 text-red-500 border border-red-500/30",
  completed: "bg-slate-500/15 text-slate-500 border border-slate-500/30",
};

export default function BookingCard({ booking }) {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [showConfirm, setShowConfirm] = useState(false);
  const isActive = booking.status === "pending" || booking.status === "confirmed";

  const { mutate: cancel, isLoading } = useMutation({
    mutationFn: () => axiosSecure.patch(`/bookings/my/${booking._id}/cancel`),
    onSuccess: () => {
      toast.success("Booking cancelled");
      queryClient.invalidateQueries(["myBookings"]);
      setShowConfirm(false);
    },
    onError: () => toast.error("Failed to cancel booking"),
  });

  const canCancel = isActive;

  return (
    <div className="bg-[color:var(--surface)] rounded-2xl border border-[color:var(--border)] shadow-[var(--shadow-xs)] p-5 card-hover-glow relative overflow-hidden">
      {/* Active order accent */}
      {isActive && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[color:var(--accent)] via-amber-400 to-[color:var(--accent)] animate-gradient-bg bg-[length:200%_100%]" />
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="font-semibold text-[color:var(--text)]">
            Table {booking.table?.tableNumber}
            <span className="text-[color:var(--text-faint)] font-normal text-sm ml-1">· {booking.table?.location}</span>
          </p>
          <p className="text-xs text-[color:var(--text-faint)] mt-0.5">Booked on {formatDate(booking.createdAt)}</p>
        </div>
        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[booking.status]}`}
        >
          {booking.status}
        </span>
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-[color:var(--text-muted)]">
          <FiCalendar size={13} className="text-[color:var(--accent)] flex-shrink-0" />
          {formatDate(booking.date)}
        </div>
        <div className="flex items-center gap-2 text-sm text-[color:var(--text-muted)]">
          <FiClock size={13} className="text-[color:var(--accent)] flex-shrink-0" />
          {booking.timeSlot}
        </div>
        <div className="flex items-center gap-2 text-sm text-[color:var(--text-muted)]">
          <FiUsers size={13} className="text-[color:var(--accent)] flex-shrink-0" />
          {booking.guestCount} guests
        </div>
        <div className="flex items-center gap-2 text-sm text-[color:var(--text-muted)] capitalize">
          <FiMapPin size={13} className="text-[color:var(--accent)] flex-shrink-0" />
          {booking.table?.location || "—"}
        </div>
      </div>

      {booking.specialRequest && (
        <p className="text-xs text-[color:var(--text-faint)] bg-[color:var(--surface-2)] border border-[color:var(--border)] rounded-lg px-3 py-2 mb-4">
          Note: {booking.specialRequest}
        </p>
      )}

      {/* Cancel */}
      {canCancel && !showConfirm && (
        <button
          onClick={() => setShowConfirm(true)}
          className="flex items-center gap-1 text-xs text-[color:var(--danger)] hover:text-red-500 transition-colors duration-200"
        >
          <FiX size={12} /> Cancel Booking
        </button>
      )}

      {showConfirm && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 mt-1"
        >
          <p className="text-xs text-[color:var(--text-faint)]">Are you sure?</p>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => cancel()}
            disabled={isLoading}
            className="text-xs text-white bg-[color:var(--danger)] hover:bg-red-600 px-3 py-1 rounded-lg transition-all duration-200 shadow-[var(--shadow-xs)]"
          >
            {isLoading ? "Cancelling..." : "Yes, cancel"}
          </motion.button>
          <button
            onClick={() => setShowConfirm(false)}
            className="text-xs text-[color:var(--text-faint)] hover:text-[color:var(--text)] transition-colors duration-200"
          >
            Keep it
          </button>
        </motion.div>
      )}
    </div>
  );
}
