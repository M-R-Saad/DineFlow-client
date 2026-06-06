import { useNavigate } from "react-router-dom";
import { FiX, FiShoppingBag, FiArrowRight } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import useCart from "../../hooks/useCart";
import CartItem from "./CartItem";
import { formatCurrency } from "../../utils/formatCurrency";

export default function CartDrawer({ open, onClose }) {
  const { cartItems, totalPrice, totalItems, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    onClose();
    navigate("/checkout");
  };

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full max-w-sm bg-[color:var(--surface)] border-l border-[color:var(--border)] shadow-[var(--shadow-lg)] z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[color:var(--border)] bg-[color:var(--surface-glass)] backdrop-blur-xl">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[color:var(--accent-soft)] flex items-center justify-center">
                  <FiShoppingBag className="text-[color:var(--accent)]" size={16} />
                </div>
                <h2 className="font-semibold text-[color:var(--text)]">Your Cart</h2>
                <AnimatePresence>
                  {totalItems > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 20 }}
                      className="bg-[color:var(--accent)] text-slate-950 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-1.5 rounded-lg text-[color:var(--text-faint)] hover:text-[color:var(--text)] hover:bg-[color:var(--surface-2)] transition-all duration-200"
              >
                <FiX size={20} />
              </motion.button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-3">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-[color:var(--text-faint)]">
                  <div className="w-20 h-20 rounded-full bg-[color:var(--surface-2)] flex items-center justify-center mb-4">
                    <FiShoppingBag size={32} className="opacity-30" />
                  </div>
                  <p className="text-sm font-medium mb-1">Your cart is empty</p>
                  <p className="text-xs">Add some delicious items!</p>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {cartItems.map((item, i) => (
                    <motion.div
                      key={item._id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.25, delay: i * 0.03 }}
                    >
                      <CartItem item={item} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="px-5 py-4 border-t border-[color:var(--border)] bg-[color:var(--surface-glass)] backdrop-blur-xl"
              >
                <div className="flex justify-between text-sm text-[color:var(--text-muted)] mb-1">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="font-semibold text-[color:var(--text)]">
                    {formatCurrency(totalPrice)}
                  </span>
                </div>
                <p className="text-xs text-[color:var(--text-faint)] mb-4">
                  Delivery charges calculated at checkout
                </p>
                <button
                  onClick={handleCheckout}
                  className="group w-full flex items-center justify-center gap-2 bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] text-slate-950 font-semibold py-3 rounded-xl transition-all duration-300 text-sm shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)]"
                >
                  Proceed to Checkout
                  <FiArrowRight
                    size={15}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </button>
                <button
                  onClick={clearCart}
                  className="w-full mt-2 text-sm text-[color:var(--text-faint)] hover:text-[color:var(--danger)] transition-colors duration-200 py-1"
                >
                  Clear cart
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
