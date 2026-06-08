import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import toast from "react-hot-toast";
import { FiCalendar, FiUsers, FiClock, FiMapPin } from "react-icons/fi";
import { motion } from "framer-motion";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { formatDate } from "../../utils/formatDate";

const STATUS_OPTIONS = ["all", "pending", "confirmed", "cancelled", "completed"];

const STATUS_STYLES = {
  pending: "bg-amber-500/15 text-amber-600 border border-amber-500/30",
  confirmed: "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30",
  cancelled: "bg-red-500/15 text-red-500 border border-red-500/30",
  completed: "bg-slate-500/15 text-slate-500 border border-slate-500/30",
};

const NEXT_ACTIONS = {
  pending:   [{ label: "Confirm",  value: "confirmed", style: "bg-green-500 hover:bg-green-600" },
              { label: "Cancel",   value: "cancelled", style: "bg-red-500 hover:bg-red-600" }],
  confirmed: [{ label: "Complete", value: "completed", style: "bg-blue-500 hover:bg-blue-600" },
              { label: "Cancel",   value: "cancelled", style: "bg-red-500 hover:bg-red-600" }],
  completed: [],
  cancelled: [],
};

export default function ManageBookings() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["adminBookings", statusFilter, dateFilter, page],
    queryFn: () =>
      axiosSecure.get("/bookings", {
        params: {
          status: statusFilter === "all" ? "" : statusFilter,
          date: dateFilter,
          page,
          limit: 10,
        },
      }).then((r) => r.data),
  });

  const { mutate: updateStatus } = useMutation({
    mutationFn: ({ id, status }) => axiosSecure.patch(`/bookings/${id}/status`, { status }),
    onSuccess: () => {
      toast.success("Booking updated");
      queryClient.invalidateQueries(["adminBookings"]);
    },
    onError: () => toast.error("Update failed"),
  });

  return (
    <>
      <Helmet><title>Bookings — DineFlow Admin</title></Helmet>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <h1 className="text-xl font-bold text-[color:var(--text)]">Bookings</h1>
        <p className="text-sm text-[color:var(--text-faint)] mt-0.5">Manage all table reservations</p>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="flex gap-1.5 flex-wrap">
          {STATUS_OPTIONS.map((s) => (
            <button
              key={s}
              onClick={() => { setStatusFilter(s); setPage(1); }}
              className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 capitalize border ${
                statusFilter === s
                  ? "text-[color:var(--accent)] border-[color:var(--accent)] bg-[color:var(--accent-soft)] shadow-[var(--shadow-accent)] font-semibold"
                  : "bg-[color:var(--surface)] text-[color:var(--text-muted)] border-[color:var(--border)] hover:border-[color:var(--accent)] hover:text-[color:var(--text)]"
              }`}
            >
              {statusFilter === s && (
                <motion.div
                  layoutId="booking-filter-active"
                  className="absolute inset-0 rounded-full bg-[color:var(--accent-soft)] border border-[color:var(--accent)]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  style={{ zIndex: -1 }}
                />
              )}
              <span className="relative z-10">{s}</span>
            </button>
          ))}
        </div>
        <input
          type="date"
          value={dateFilter}
          onChange={(e) => { setDateFilter(e.target.value); setPage(1); }}
          className="border border-[color:var(--border)] rounded-xl px-3 py-1.5 text-sm bg-[color:var(--surface)] text-[color:var(--text)] focus:outline-none input-glow"
        />
        {dateFilter && (
          <button
            onClick={() => setDateFilter("")}
            className="text-xs text-[color:var(--text-faint)] hover:text-[color:var(--accent)] transition-colors duration-200"
          >
            Clear date
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="text-center py-20 text-[color:var(--text-faint)] text-sm">Loading...</div>
      ) : data?.data?.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-20 text-[color:var(--text-faint)]"
        >
          <div className="w-16 h-16 rounded-full bg-[color:var(--surface-2)] flex items-center justify-center mx-auto mb-3">
            <FiCalendar size={24} className="opacity-30" />
          </div>
          <p className="text-sm">No bookings found</p>
        </motion.div>
      ) : (
        <div className="space-y-3">
          {data?.data?.map((booking, i) => (
            <motion.div
              key={booking._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03, duration: 0.3 }}
              className="bg-[color:var(--surface)] rounded-2xl border border-[color:var(--border)] shadow-[var(--shadow-xs)] p-5 hover:border-[color:var(--border-glow)] hover:shadow-[var(--shadow-sm)] transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-[color:var(--text)]">{booking.guestName}</span>
                    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full capitalize ${STATUS_STYLES[booking.status]}`}>
                      {booking.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-[color:var(--text-muted)]">
                    <span className="flex items-center gap-1.5">
                      <FiCalendar size={12} className="text-[color:var(--accent)]" />
                      {formatDate(booking.date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiClock size={12} className="text-[color:var(--accent)]" />
                      {booking.timeSlot}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiUsers size={12} className="text-[color:var(--accent)]" />
                      {booking.guestCount} guests
                    </span>
                    <span className="flex items-center gap-1.5 capitalize">
                      <FiMapPin size={12} className="text-[color:var(--accent)]" />
                      Table {booking.table?.tableNumber} · {booking.table?.location}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-[color:var(--text-faint)]">
                    {booking.guestEmail} · {booking.guestPhone}
                  </div>
                  {booking.specialRequest && (
                    <p className="mt-2 text-xs text-[color:var(--text-muted)] bg-[color:var(--surface-2)] px-3 py-1.5 rounded-lg inline-block border border-[color:var(--border)]">
                      Note: {booking.specialRequest}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  {NEXT_ACTIONS[booking.status]?.map((action) => (
                    <motion.button
                      key={action.value}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => updateStatus({ id: booking._id, status: action.value })}
                      className={`${action.style} text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition shadow-[var(--shadow-xs)]`}
                    >
                      {action.label}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {data?.pagination?.pages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: data.pagination.pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`relative w-9 h-9 rounded-full text-sm font-medium transition-all duration-300 ${
                p === page
                  ? "text-slate-950 shadow-[var(--shadow-accent)]"
                  : "bg-[color:var(--surface)] border border-[color:var(--border)] text-[color:var(--text-muted)] hover:border-[color:var(--accent)]"
              }`}
            >
              {p === page && (
                <motion.div
                  layoutId="booking-page-active"
                  className="absolute inset-0 rounded-full bg-[color:var(--accent)]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  style={{ zIndex: -1 }}
                />
              )}
              <span className="relative z-10">{p}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
