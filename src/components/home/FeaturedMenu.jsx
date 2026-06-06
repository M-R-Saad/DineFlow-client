import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import axiosPublic from "../../api/axiosPublic";
import MenuCard from "../menu/MenuCard";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function FeaturedMenu() {
  const { data: items, isLoading } = useQuery({
    queryKey: ["featuredMenu"],
    queryFn: () => axiosPublic.get("/menu/featured").then((r) => r.data.data),
  });

  if (isLoading || !items?.length) return null;

  return (
    <section className="py-20 bg-[color:var(--bg)] relative isolate overflow-hidden">
      {/* Decorative blurs */}
      <div className="absolute top-20 right-[-10%] w-72 h-72 bg-[color:var(--accent-soft)] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-[color:var(--accent)] text-sm font-semibold uppercase tracking-[0.2em] mb-2">
            Chef's Pick
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[color:var(--text)] mb-3">
            Featured Dishes
          </h2>
          <div className="w-16 h-1 bg-[color:var(--accent)] rounded-full mx-auto opacity-60" />
        </motion.div>

        {/* Grid with staggered entrance */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
        >
          {items.map((item) => (
            <motion.div key={item._id} variants={itemVariants}>
              <MenuCard item={item} />
            </motion.div>
          ))}
        </motion.div>

        {/* View Full Menu button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center mt-10"
        >
          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-7 py-2.5 text-sm font-semibold text-[color:var(--text)] shadow-[var(--shadow-xs)] transition-all duration-300 hover:-translate-y-1 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] hover:shadow-[var(--shadow-accent)]"
          >
            View Full Menu
            <FiArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
