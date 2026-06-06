import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import axiosPublic from "../../api/axiosPublic";
import { MenuCardSkeleton } from "../../components/shared/Loader";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Menu() {
  const { data: categories, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: () => axiosPublic.get("/categories").then((r) => r.data.data),
  });

  return (
    <>
      <Helmet>
        <title>Menu — DineFlow</title>
      </Helmet>

      {/* Page header */}
      <div className="relative overflow-hidden py-16 text-center">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[color:var(--surface-2)] to-[color:var(--bg)]" />
        <div className="absolute -top-20 right-[-10%] h-40 w-40 rounded-full bg-[color:var(--accent-soft)] blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-10 left-[-5%] h-32 w-32 rounded-full bg-[color:var(--accent-2)] opacity-10 blur-[60px] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[color:var(--accent)] text-sm font-semibold uppercase tracking-[0.2em] mb-2">
            Explore
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-[color:var(--text)] mb-2">
            Our Menu
          </h1>
          <p className="text-[color:var(--text-muted)] text-sm">
            Choose a category to explore our dishes
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-2xl animate-shimmer"
              />
            ))}
          </div>
        ) : !categories || categories.length === 0 ? (
          <div className="text-center py-20 text-[color:var(--text-faint)]">
            <div className="text-5xl mb-4">🍽️</div>
            <p className="text-lg font-medium mb-1">No categories yet</p>
            <p className="text-sm">Check back soon!</p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5"
          >
            {categories.map((cat) => (
              <motion.div key={cat._id} variants={itemVariants}>
                <Link
                  to={`/menu/category/${cat.slug || cat._id}?cid=${cat._id}`}
                  className="group block relative aspect-[4/3] rounded-2xl overflow-hidden border border-[color:var(--border)] shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)] hover:border-[color:var(--border-glow)] transition-all duration-400"
                >
                  {/* Category image or gradient fallback */}
                  {cat.imageURL ? (
                    <img
                      src={cat.imageURL}
                      alt={cat.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--accent)] to-orange-800" />
                  )}

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:from-black/85 transition-all duration-300" />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-end p-4 text-center">
                    <h3 className="text-white text-lg font-bold mb-1 group-hover:text-[color:var(--accent)] transition-colors duration-300">
                      {cat.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-white/60 text-xs font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      Browse dishes
                      <FiArrowRight
                        size={12}
                        className="group-hover:translate-x-0.5 transition-transform duration-300"
                      />
                    </div>
                  </div>

                  {/* Top glow on hover */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[color:var(--accent)] to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </>
  );
}
