import { FiX, FiPackage, FiMapPin, FiCreditCard, FiClock, FiFileText } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import OrderStatusBadge from "./OrderStatusBadge";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDate } from "../../utils/formatDate";

const PAYMENT_LABELS = {
  cash: "Cash on Delivery",
  bkash: "bKash",
  nagad: "Nagad",
  card: "Card",
};

export default function OrderDetailModal({ order, onClose }) {
  if (!order) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 24 }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
          className="relative bg-[color:var(--surface)] rounded-2xl w-full max-w-lg border border-[color:var(--border)] shadow-[var(--shadow-lg)] overflow-hidden max-h-[85vh] flex flex-col"
        >
          {/* Accent top line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[color:var(--accent)] to-transparent opacity-50" />

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[color:var(--border)] flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[color:var(--accent-soft)] flex items-center justify-center">
                <FiPackage className="text-[color:var(--accent)]" size={17} />
              </div>
              <div>
                <h2 className="font-semibold text-[color:var(--text)] text-sm">
                  {order.orderNumber}
                </h2>
                <p className="text-xs text-[color:var(--text-faint)]">
                  {formatDate(order.createdAt)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <OrderStatusBadge status={order.status} />
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-[color:var(--text-faint)] hover:text-[color:var(--text)] hover:bg-[color:var(--surface-2)] transition-all duration-200"
              >
                <FiX size={18} />
              </button>
            </div>
          </div>

          {/* Scrollable content */}
          <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">
            {/* Items list */}
            <div>
              <h3 className="text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-[0.15em] mb-3">
                Items Ordered
              </h3>
              <div className="bg-[color:var(--surface-2)] rounded-xl border border-[color:var(--border)] divide-y divide-[color:var(--border)] overflow-hidden">
                {order.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between px-4 py-3"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[color:var(--text)] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[color:var(--text-faint)]">
                        {formatCurrency(item.price)} × {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-[color:var(--text)] ml-4">
                      {formatCurrency(item.subtotal)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-3">
              {/* Order type */}
              <div className="bg-[color:var(--surface-2)] rounded-xl border border-[color:var(--border)] p-3.5">
                <div className="flex items-center gap-2 mb-1.5">
                  <FiPackage size={13} className="text-[color:var(--accent)]" />
                  <span className="text-xs font-medium text-[color:var(--text-faint)] uppercase tracking-wider">
                    Type
                  </span>
                </div>
                <p className="text-sm font-semibold text-[color:var(--text)] capitalize">
                  {order.orderType}
                </p>
              </div>

              {/* Payment */}
              <div className="bg-[color:var(--surface-2)] rounded-xl border border-[color:var(--border)] p-3.5">
                <div className="flex items-center gap-2 mb-1.5">
                  <FiCreditCard size={13} className="text-[color:var(--accent)]" />
                  <span className="text-xs font-medium text-[color:var(--text-faint)] uppercase tracking-wider">
                    Payment
                  </span>
                </div>
                <p className="text-sm font-semibold text-[color:var(--text)]">
                  {PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod}
                </p>
                <p className="text-xs text-[color:var(--text-faint)] capitalize mt-0.5">
                  {order.paymentStatus}
                </p>
              </div>

              {/* Estimated time */}
              {order.estimatedTime && (
                <div className="bg-[color:var(--surface-2)] rounded-xl border border-[color:var(--border)] p-3.5">
                  <div className="flex items-center gap-2 mb-1.5">
                    <FiClock size={13} className="text-[color:var(--accent)]" />
                    <span className="text-xs font-medium text-[color:var(--text-faint)] uppercase tracking-wider">
                      Est. Time
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[color:var(--text)]">
                    {order.estimatedTime} min
                  </p>
                </div>
              )}

              {/* Delivery address */}
              {order.deliveryAddress && (
                <div className={`bg-[color:var(--surface-2)] rounded-xl border border-[color:var(--border)] p-3.5 ${order.estimatedTime ? "" : "col-span-2"}`}>
                  <div className="flex items-center gap-2 mb-1.5">
                    <FiMapPin size={13} className="text-[color:var(--accent)]" />
                    <span className="text-xs font-medium text-[color:var(--text-faint)] uppercase tracking-wider">
                      Delivery Address
                    </span>
                  </div>
                  <p className="text-sm text-[color:var(--text)] leading-relaxed">
                    {order.deliveryAddress}
                  </p>
                </div>
              )}
            </div>

            {/* Note */}
            {order.note && (
              <div className="bg-[color:var(--surface-2)] rounded-xl border border-[color:var(--border)] p-3.5">
                <div className="flex items-center gap-2 mb-1.5">
                  <FiFileText size={13} className="text-[color:var(--accent)]" />
                  <span className="text-xs font-medium text-[color:var(--text-faint)] uppercase tracking-wider">
                    Special Note
                  </span>
                </div>
                <p className="text-sm text-[color:var(--text)] leading-relaxed italic">
                  "{order.note}"
                </p>
              </div>
            )}
          </div>

          {/* Footer — Price breakdown */}
          <div className="px-6 py-4 border-t border-[color:var(--border)] bg-[color:var(--surface-glass)] backdrop-blur-xl flex-shrink-0">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[color:var(--text-muted)]">
                <span>Subtotal</span>
                <span>{formatCurrency(order.totalAmount)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-500">
                  <span>Discount</span>
                  <span>−{formatCurrency(order.discount)}</span>
                </div>
              )}
              {order.orderType === "delivery" && (
                <div className="flex justify-between text-[color:var(--text-muted)]">
                  <span>Delivery</span>
                  <span>{formatCurrency(order.finalAmount - order.totalAmount + order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-base text-[color:var(--text)] pt-2 border-t border-[color:var(--border)]">
                <span>Total</span>
                <span className="text-[color:var(--accent)]">
                  {formatCurrency(order.finalAmount)}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
