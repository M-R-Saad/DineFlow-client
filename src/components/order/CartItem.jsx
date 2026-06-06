import { FiTrash2, FiPlus, FiMinus } from "react-icons/fi";
import { motion } from "framer-motion";
import useCart from "../../hooks/useCart";
import { formatCurrency } from "../../utils/formatCurrency";

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex items-center gap-3 py-3.5 border-b border-[color:var(--border)] last:border-0">
      <img
        src={item.imageURL}
        alt={item.name}
        className="w-14 h-14 rounded-xl object-cover flex-shrink-0 border border-[color:var(--border)] shadow-[var(--shadow-xs)]"
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[color:var(--text)] truncate">
          {item.name}
        </p>
        <p className="text-[color:var(--accent)] text-sm font-semibold mt-0.5">
          {formatCurrency(
            (item.discountedPrice || item.price) * item.quantity
          )}
        </p>
      </div>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => updateQuantity(item._id, item.quantity - 1)}
          className="w-7 h-7 rounded-full border border-[color:var(--border)] flex items-center justify-center text-[color:var(--text-faint)] hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] transition-all duration-200"
        >
          <FiMinus size={11} />
        </motion.button>
        <span className="text-sm font-semibold w-5 text-center text-[color:var(--text)]">
          {item.quantity}
        </span>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => updateQuantity(item._id, item.quantity + 1)}
          className="w-7 h-7 rounded-full border border-[color:var(--border)] flex items-center justify-center text-[color:var(--text-faint)] hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] transition-all duration-200"
        >
          <FiPlus size={11} />
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => removeFromCart(item._id)}
          className="w-7 h-7 rounded-full flex items-center justify-center text-[color:var(--text-faint)] hover:text-[color:var(--danger)] hover:bg-red-500/10 transition-all duration-200 ml-0.5"
        >
          <FiTrash2 size={12} />
        </motion.button>
      </div>
    </div>
  );
}
