import { FiPackage, FiChevronRight } from "react-icons/fi";
import OrderStatusBadge from "./OrderStatusBadge";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDate } from "../../utils/formatDate";

export default function OrderCard({ order, onClick }) {
  const isActive = ["pending", "confirmed", "preparing", "ready", "out_for_delivery"].includes(order.status);

  return (
    <div
      onClick={onClick}
      className="group bg-[color:var(--surface)] rounded-2xl border border-[color:var(--border)] shadow-[var(--shadow-xs)] p-5 card-hover-glow relative overflow-hidden cursor-pointer"
    >
      {/* Accent top line for active orders */}
      {isActive && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[color:var(--accent)] via-amber-400 to-[color:var(--accent)] animate-gradient-bg bg-[length:200%_100%]" />
      )}

      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[color:var(--accent-soft)] flex items-center justify-center">
            <FiPackage className="text-[color:var(--accent)]" size={15} />
          </div>
          <span className="text-sm font-semibold text-[color:var(--text)]">
            {order.orderNumber}
          </span>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <div className="text-xs text-[color:var(--text-faint)] mb-3">
        {formatDate(order.createdAt)}
      </div>

      <div className="space-y-1.5 mb-4">
        {order.items.slice(0, 3).map((item, i) => (
          <div
            key={i}
            className="flex justify-between text-sm text-[color:var(--text-muted)]"
          >
            <span className="truncate max-w-[200px]">
              {item.name} × {item.quantity}
            </span>
            <span className="font-medium">{formatCurrency(item.subtotal)}</span>
          </div>
        ))}
        {order.items.length > 3 && (
          <p className="text-xs text-[color:var(--text-faint)]">
            +{order.items.length - 3} more items
          </p>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[color:var(--border)]">
        <div>
          <span className="text-xs text-[color:var(--text-faint)] capitalize">
            {order.orderType} · {order.paymentMethod}
          </span>
          <p className="text-base font-bold text-[color:var(--accent)]">
            {formatCurrency(order.finalAmount)}
          </p>
        </div>
        <div className="flex items-center gap-1 text-xs font-medium text-[color:var(--text-muted)] group-hover:text-[color:var(--accent)] transition-colors duration-200">
          Details
          <FiChevronRight
            size={12}
            className="group-hover:translate-x-0.5 transition-transform duration-200"
          />
        </div>
      </div>
    </div>
  );
}
