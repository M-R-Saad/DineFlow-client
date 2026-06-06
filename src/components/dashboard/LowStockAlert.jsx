import { Link } from "react-router-dom";
import { MdWarning } from "react-icons/md";
import { motion } from "framer-motion";

export default function LowStockAlert({ items = [] }) {
  if (!items.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 relative overflow-hidden"
    >
      {/* Pulse left accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500 rounded-r-full" />

      <div className="flex items-center gap-2 mb-3">
        <div className="w-7 h-7 rounded-lg bg-red-500/20 flex items-center justify-center">
          <MdWarning className="text-red-500" size={15} />
        </div>
        <h3 className="font-semibold text-red-500 text-sm">
          Low Stock Alert ({items.length} item{items.length > 1 ? "s" : ""})
        </h3>
      </div>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item._id} className="flex items-center justify-between text-sm">
            <span className="text-[color:var(--text)]">{item.name}</span>
            <span className="text-red-500 font-medium">
              {item.currentStock} {item.unit} left
              <span className="text-[color:var(--text-faint)] font-normal ml-1">(min: {item.minimumStock})</span>
            </span>
          </div>
        ))}
      </div>
      <Link
        to="/dashboard/inventory"
        className="inline-block mt-3 text-xs text-red-500 hover:underline font-medium"
      >
        Manage Inventory →
      </Link>
    </motion.div>
  );
}
