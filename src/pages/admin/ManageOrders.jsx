import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import toast from "react-hot-toast";
import { FiChevronDown, FiChevronUp, FiPackage } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import OrderStatusBadge from "../../components/order/OrderStatusBadge";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDate } from "../../utils/formatDate";

const STATUS_OPTIONS = ["all", "pending", "confirmed", "preparing", "ready", "out_for_delivery", "delivered", "cancelled"];

const NEXT_ACTIONS = {
  pending:          [{ label: "Confirm",      value: "confirmed",        style: "bg-blue-500 hover:bg-blue-600" },
                     { label: "Cancel",       value: "cancelled",        style: "bg-red-500 hover:bg-red-600" }],
  confirmed:        [{ label: "Preparing",    value: "preparing",        style: "bg-purple-500 hover:bg-purple-600" }],
  preparing:        [{ label: "Ready",        value: "ready",            style: "bg-indigo-500 hover:bg-indigo-600" }],
  ready:            [{ label: "Out for Del.", value: "out_for_delivery", style: "bg-cyan-500 hover:bg-cyan-600" },
                     { label: "Delivered",    value: "delivered",        style: "bg-green-500 hover:bg-green-600" }],
  out_for_delivery: [{ label: "Delivered",    value: "delivered",        style: "bg-green-500 hover:bg-green-600" }],
  delivered:        [],
  cancelled:        [],
};

function OrderRow({ order, onUpdateStatus }) {
  const [expanded, setExpanded] = useState(false);
  const isActive = ["pending", "confirmed", "preparing", "ready", "out_for_delivery"].includes(order.status);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[color:var(--surface)] rounded-2xl border border-[color:var(--border)] shadow-[var(--shadow-xs)] overflow-hidden hover:border-[color:var(--border-glow)] transition-all duration-300 relative"
    >
      {isActive && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[color:var(--accent)] via-amber-400 to-[color:var(--accent)] animate-gradient-bg bg-[length:200%_100%]" />
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between px-5 py-4 gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[color:var(--accent-soft)] flex items-center justify-center flex-shrink-0">
            <FiPackage className="text-[color:var(--accent)]" size={16} />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-[color:var(--text)] text-sm">{order.orderNumber}</p>
            <p className="text-xs text-[color:var(--text-faint)]">
              {order.user?.name} · {formatDate(order.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <OrderStatusBadge status={order.status} />
          <span className="text-sm font-bold text-[color:var(--text)]">{formatCurrency(order.finalAmount)}</span>
          <span className="text-xs text-[color:var(--text-faint)] capitalize">{order.orderType} · {order.paymentMethod}</span>

          <div className="flex gap-1.5">
            {NEXT_ACTIONS[order.status]?.map((action) => (
              <motion.button
                key={action.value}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onUpdateStatus(order._id, action.value)}
                className={`${action.style} text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition shadow-[var(--shadow-xs)]`}
              >
                {action.label}
              </motion.button>
            ))}
          </div>

          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1.5 rounded-lg text-[color:var(--text-faint)] hover:text-[color:var(--text)] hover:bg-[color:var(--surface-2)] transition-all duration-200"
          >
            {expanded ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-[color:var(--border)] px-5 py-4 bg-[color:var(--surface-2)]">
              <div className="space-y-2 mb-3">
                {order.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm text-[color:var(--text-muted)]">
                    <span>{item.name} × {item.quantity}</span>
                    <span className="font-medium">{formatCurrency(item.subtotal)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-[color:var(--border)] pt-2 flex justify-between text-sm font-semibold text-[color:var(--text)]">
                <span>Total</span>
                <span className="text-[color:var(--accent)]">{formatCurrency(order.finalAmount)}</span>
              </div>
              {order.deliveryAddress && (
                <p className="text-xs text-[color:var(--text-faint)] mt-2">
                  Delivery: {order.deliveryAddress}
                </p>
              )}
              {order.note && (
                <p className="text-xs text-[color:var(--text-faint)] mt-1">Note: {order.note}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ManageOrders() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["adminOrders", statusFilter, page],
    queryFn: () =>
      axiosSecure.get("/orders", {
        params: {
          status: statusFilter === "all" ? "" : statusFilter,
          page,
          limit: 10,
        },
      }).then((r) => r.data),
  });

  const { mutate: updateStatus } = useMutation({
    mutationFn: ({ id, status }) => axiosSecure.patch(`/orders/${id}/status`, { status }),
    onSuccess: () => {
      toast.success("Order status updated");
      queryClient.invalidateQueries(["adminOrders"]);
      queryClient.invalidateQueries(["orderStats"]);
    },
    onError: () => toast.error("Update failed"),
  });

  const handleUpdateStatus = (id, status) => updateStatus({ id, status });

  return (
    <>
      <Helmet><title>Orders — DineFlow Admin</title></Helmet>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <h1 className="text-xl font-bold text-[color:var(--text)]">Orders</h1>
        <p className="text-sm text-[color:var(--text-faint)] mt-0.5">Track and manage all customer orders</p>
      </motion.div>

      {/* Status filter with animated active pill */}
      <div className="flex gap-1.5 flex-wrap mb-5">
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
                layoutId="order-filter-active"
                className="absolute inset-0 rounded-full bg-[color:var(--accent-soft)] border border-[color:var(--accent)]"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                style={{ zIndex: -1 }}
              />
            )}
            <span className="relative z-10">{s.replace(/_/g, " ")}</span>
          </button>
        ))}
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
            <FiPackage size={24} className="opacity-30" />
          </div>
          <p className="text-sm">No orders found</p>
        </motion.div>
      ) : (
        <div className="space-y-3">
          {data?.data?.map((order) => (
            <OrderRow
              key={order._id}
              order={order}
              onUpdateStatus={handleUpdateStatus}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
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
                  layoutId="order-page-active"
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
