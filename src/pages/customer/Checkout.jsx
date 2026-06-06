import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Helmet } from "react-helmet-async";
import toast from "react-hot-toast";
import { FiShoppingBag, FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";
import useCart from "../../hooks/useCart";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import CartItem from "../../components/order/CartItem";
import { formatCurrency } from "../../utils/formatCurrency";

const PAYMENT_METHODS = [
  { value: "cash", label: "Cash on Delivery", icon: "💵" },
  { value: "bkash", label: "bKash", icon: "📱" },
  { value: "nagad", label: "Nagad", icon: "📲" },
  { value: "card", label: "Card", icon: "💳" },
];

export default function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const [orderType, setOrderType] = useState("delivery");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { deliveryAddress: "", note: "" },
  });

  const deliveryCharge = orderType === "delivery" ? 60 : 0;
  const finalAmount = totalPrice + deliveryCharge;

  const onSubmit = async (data) => {
    if (cartItems.length === 0) return toast.error("Your cart is empty");
    setLoading(true);
    try {
      const items = cartItems.map((i) => ({
        menuItem: i._id,
        name: i.name,
        price: i.discountedPrice || i.price,
        quantity: i.quantity,
        subtotal: (i.discountedPrice || i.price) * i.quantity,
      }));

      await axiosSecure.post("/orders", {
        items,
        orderType,
        deliveryAddress: orderType === "delivery" ? data.deliveryAddress : null,
        paymentMethod,
        note: data.note,
        discount: 0,
      });

      clearCart();
      toast.success("Order placed successfully!");
      navigate("/my-orders");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-[color:var(--text-faint)]">
        <div className="w-20 h-20 rounded-full bg-[color:var(--surface-2)] flex items-center justify-center mb-4">
          <FiShoppingBag size={32} className="opacity-30" />
        </div>
        <p className="font-medium text-lg">Your cart is empty</p>
        <button
          onClick={() => navigate("/menu")}
          className="mt-4 text-[color:var(--accent)] text-sm hover:underline font-medium"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Checkout — DineFlow</title>
      </Helmet>
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <h1 className="text-2xl font-bold text-[color:var(--text)]">
            Checkout
          </h1>
          {/* Step indicators */}
          <div className="flex items-center gap-2 mt-3">
            {["Cart", "Details", "Payment"].map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    i <= 1
                      ? "bg-[color:var(--accent)] text-slate-950"
                      : "bg-[color:var(--surface-3)] text-[color:var(--text-faint)]"
                  }`}
                >
                  {i + 1}
                </div>
                <span
                  className={`text-xs font-medium ${
                    i <= 1
                      ? "text-[color:var(--text)]"
                      : "text-[color:var(--text-faint)]"
                  }`}
                >
                  {step}
                </span>
                {i < 2 && (
                  <div className="w-8 h-px bg-[color:var(--border)] mx-1" />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left — Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="lg:col-span-2 space-y-5"
          >
            {/* Order type */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="bg-[color:var(--surface)] rounded-2xl p-5 border border-[color:var(--border)] shadow-[var(--shadow-xs)]"
            >
              <h2 className="font-semibold text-[color:var(--text)] mb-3">
                Order Type
              </h2>
              <div className="flex gap-3">
                {["delivery", "pickup"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setOrderType(type)}
                    className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 capitalize ${
                      orderType === type
                        ? "border-[color:var(--accent)] bg-[color:var(--accent-soft)] text-[color:var(--accent)] shadow-[var(--shadow-xs)]"
                        : "border-[color:var(--border)] text-[color:var(--text-muted)] hover:border-[color:var(--accent)]"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Delivery address */}
            {orderType === "delivery" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-[color:var(--surface)] rounded-2xl p-5 border border-[color:var(--border)] shadow-[var(--shadow-xs)]"
              >
                <h2 className="font-semibold text-[color:var(--text)] mb-3">
                  Delivery Address
                </h2>
                <textarea
                  {...register("deliveryAddress", {
                    required: "Address is required for delivery",
                  })}
                  rows={3}
                  placeholder="House no, road, area, city..."
                  className="w-full border border-[color:var(--border)] rounded-xl px-3.5 py-2.5 text-sm bg-[color:var(--surface)] text-[color:var(--text)] placeholder:text-[color:var(--text-faint)] focus:outline-none input-glow resize-none"
                />
                {errors.deliveryAddress && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.deliveryAddress.message}
                  </p>
                )}
              </motion.div>
            )}

            {/* Payment */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="bg-[color:var(--surface)] rounded-2xl p-5 border border-[color:var(--border)] shadow-[var(--shadow-xs)]"
            >
              <h2 className="font-semibold text-[color:var(--text)] mb-3">
                Payment Method
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                {PAYMENT_METHODS.map((m) => (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => setPaymentMethod(m.value)}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 ${
                      paymentMethod === m.value
                        ? "border-[color:var(--accent)] bg-[color:var(--accent-soft)] text-[color:var(--accent)] shadow-[var(--shadow-xs)]"
                        : "border-[color:var(--border)] text-[color:var(--text-muted)] hover:border-[color:var(--accent)]"
                    }`}
                  >
                    <span>{m.icon}</span> {m.label}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Note */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="bg-[color:var(--surface)] rounded-2xl p-5 border border-[color:var(--border)] shadow-[var(--shadow-xs)]"
            >
              <h2 className="font-semibold text-[color:var(--text)] mb-3">
                Special Note{" "}
                <span className="text-[color:var(--text-faint)] font-normal text-xs">
                  (optional)
                </span>
              </h2>
              <textarea
                {...register("note")}
                rows={2}
                placeholder="Any special instructions..."
                className="w-full border border-[color:var(--border)] rounded-xl px-3.5 py-2.5 text-sm bg-[color:var(--surface)] text-[color:var(--text)] placeholder:text-[color:var(--text-faint)] focus:outline-none input-glow resize-none"
              />
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="group w-full flex items-center justify-center gap-2 bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] disabled:opacity-60 text-slate-950 font-semibold py-3.5 rounded-xl transition-all duration-300 text-sm shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)]"
            >
              {loading
                ? "Placing Order..."
                : `Place Order — ${formatCurrency(finalAmount)}`}
              {!loading && (
                <FiArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              )}
            </motion.button>
          </form>

          {/* Right — Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="bg-[color:var(--surface)] rounded-2xl p-5 border border-[color:var(--border)] shadow-[var(--shadow-xs)] h-fit sticky top-24"
          >
            <h2 className="font-semibold text-[color:var(--text)] mb-4">
              Order Summary
            </h2>
            <div className="divide-y divide-[color:var(--border)]">
              {cartItems.map((item) => (
                <CartItem key={item._id} item={item} />
              ))}
            </div>
            <div className="mt-4 space-y-2 text-sm text-[color:var(--text-muted)] border-t border-[color:var(--border)] pt-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatCurrency(totalPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>
                  {orderType === "delivery"
                    ? formatCurrency(deliveryCharge)
                    : "Free"}
                </span>
              </div>
              <div className="flex justify-between font-bold text-[color:var(--text)] text-base pt-2 border-t border-[color:var(--border)]">
                <span>Total</span>
                <span className="text-[color:var(--accent)]">
                  {formatCurrency(finalAmount)}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
