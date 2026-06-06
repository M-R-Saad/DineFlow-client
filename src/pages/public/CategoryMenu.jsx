import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { FiArrowLeft } from "react-icons/fi";
import axiosPublic from "../../api/axiosPublic";
import MenuCard from "../../components/menu/MenuCard";
import MenuSearch from "../../components/menu/MenuSearch";
import { MenuCardSkeleton } from "../../components/shared/Loader";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function CategoryMenu() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get("cid") || "";
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  // Fetch the category info to show the name
  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: () => axiosPublic.get("/categories").then((r) => r.data.data),
  });

  const category = categories?.find(
    (c) => c._id === categoryId || c.slug === slug
  );
  const resolvedCategoryId = category?._id || categoryId;

  const { data: menuData, isLoading } = useQuery({
    queryKey: ["menu", resolvedCategoryId, search, sort, page],
    queryFn: () =>
      axiosPublic
        .get("/menu", {
          params: {
            category: resolvedCategoryId,
            search,
            sort,
            page,
            limit: 12,
          },
        })
        .then((r) => r.data),
    keepPreviousData: true,
    enabled: !!resolvedCategoryId,
  });

  const handleSearch = (val) => {
    setSearch(val);
    setPage(1);
  };

  return (
    <>
      <Helmet>
        <title>
          {category?.name || "Menu"} — DineFlow
        </title>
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
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-sm text-[color:var(--accent)] hover:text-[color:var(--accent-strong)] font-medium transition-colors duration-200 mb-3"
          >
            <FiArrowLeft size={14} />
            All Categories
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-[color:var(--text)] mb-2">
            {category?.name || "Menu"}
          </h1>
          <p className="text-[color:var(--text-muted)] text-sm">
            Explore all dishes in this category
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6"
        >
          <MenuSearch onSearch={handleSearch} />
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            className="border border-[color:var(--border)] rounded-full px-4 py-2 text-sm text-[color:var(--text)] focus:outline-none input-glow bg-[color:var(--surface)] cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </motion.div>

        {!isLoading && menuData && (
          <p className="text-sm text-[color:var(--text-faint)] mb-4">
            {menuData.pagination.total} items found
          </p>
        )}

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <MenuCardSkeleton key={i} />
            ))}
          </div>
        ) : menuData?.data?.length === 0 ? (
          <div className="text-center py-20 text-[color:var(--text-faint)]">
            <div className="text-5xl mb-4">🍽️</div>
            <p className="text-lg font-medium mb-1">No dishes found</p>
            <p className="text-sm">Try a different search</p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={`${resolvedCategoryId}-${search}-${sort}-${page}`}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            {menuData?.data?.map((item) => (
              <motion.div key={item._id} variants={itemVariants}>
                <MenuCard item={item} />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Pagination */}
        {menuData?.pagination?.pages > 1 && (
          <div className="flex justify-center gap-2 mt-10">
            {Array.from(
              { length: menuData.pagination.pages },
              (_, i) => i + 1
            ).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`relative w-9 h-9 rounded-full text-sm font-medium transition-all duration-300 ${
                  p === page
                    ? "text-slate-950 shadow-[var(--shadow-accent)]"
                    : "bg-[color:var(--surface)] border border-[color:var(--border)] text-[color:var(--text-muted)] hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                }`}
              >
                {p === page && (
                  <motion.div
                    layoutId="catmenu-page-active"
                    className="absolute inset-0 rounded-full bg-[color:var(--accent)]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    style={{ zIndex: -1 }}
                  />
                )}
                <span className="relative z-10">{p}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
