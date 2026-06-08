import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FiPackage } from "react-icons/fi";
import { motion } from "framer-motion";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import OrderCard from "../../components/order/OrderCard";
import OrderDetailModal from "../../components/order/OrderDetailModal";
import Loader from "../../components/shared/Loader";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function MyOrders() {
  const axiosSecure = useAxiosSecure();
  const [selectedOrder, setSelectedOrder] = useState(null);

  const { data: orders, isLoading } = useQuery({
    queryKey: ["myOrders"],
    queryFn: () => axiosSecure.get("/orders/my").then((r) => r.data.data),
  });

  return (
    <>
      <Helmet><title>My Orders — DineFlow</title></Helmet>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-[color:var(--text)] mb-6"
        >
          My Orders
        </motion.h1>

        {isLoading ? (
          <Loader />
        ) : orders?.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-20 text-[color:var(--text-faint)]"
          >
            <div className="w-20 h-20 rounded-full bg-[color:var(--surface-2)] flex items-center justify-center mx-auto mb-4">
              <FiPackage size={32} className="opacity-30" />
            </div>
            <p className="font-medium text-lg mb-1">No orders yet</p>
            <p className="text-sm mb-4">Place your first order to see it here</p>
            <Link to="/menu" className="text-[color:var(--accent)] text-sm hover:underline font-medium">Browse Menu</Link>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {orders.map((order) => (
              <motion.div key={order._id} variants={itemVariants}>
                <OrderCard
                  order={order}
                  onClick={() => setSelectedOrder(order)}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <OrderDetailModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </>
  );
}
