import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";
import OrderStatusBadge from "../order/OrderStatusBadge";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDate } from "../../utils/formatDate";

export default function RecentOrders({ orders = [] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.4 }}
      className="bg-[color:var(--surface)] rounded-2xl shadow-[var(--shadow-xs)] border border-[color:var(--border)] overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-[color:var(--border)]">
        <h3 className="font-semibold text-[color:var(--text)] text-sm">Recent Orders</h3>
        <Link
          to="/dashboard/orders"
          className="group flex items-center gap-1 text-xs text-[color:var(--accent)] hover:underline font-medium"
        >
          View all
          <FiArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform duration-200" />
        </Link>
      </div>
      {orders.length === 0 ? (
        <div className="py-10 text-center text-[color:var(--text-faint)] text-sm">No orders yet</div>
      ) : (
        <div className="divide-y divide-[color:var(--border)]">
          {orders.map((order, i) => (
            <motion.div
              key={order._id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * i, duration: 0.3 }}
              className="flex items-center justify-between px-5 py-3.5 hover:bg-[color:var(--surface-2)] transition-colors duration-150"
            >
              <div>
                <p className="text-sm font-medium text-[color:var(--text)]">{order.orderNumber}</p>
                <p className="text-xs text-[color:var(--text-faint)]">
                  {order.user?.name} · {formatDate(order.createdAt)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-[color:var(--text)]">
                  {formatCurrency(order.finalAmount)}
                </span>
                <OrderStatusBadge status={order.status} />
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
