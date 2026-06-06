import { Link } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { HiOutlineFire } from "react-icons/hi";
import { MdOutlineLocalDining } from "react-icons/md";
import { motion } from "framer-motion";
import useCart from "../../hooks/useCart";
import toast from "react-hot-toast";
import { formatCurrency } from "../../utils/formatCurrency";

export default function MenuCard({ item }) {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(item);
    toast.success(`${item.name} added to cart`);
  };

  const displayPrice = item.discountedPrice || item.price;

  return (
    <Link
      to={`/menu/${item._id}`}
      className="group relative bg-[color:var(--surface)] rounded-2xl shadow-[var(--shadow-xs)] border border-[color:var(--border)] flex flex-col overflow-hidden card-hover-glow"
    >
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img
          src={item.imageURL}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <span className="text-white text-xs font-semibold bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">
            View Details
          </span>
        </div>
        {/* Badges */}
        {item.discountedPrice && (
          <span className="absolute top-2.5 left-2.5 bg-[color:var(--danger)] text-white text-xs font-semibold px-2.5 py-0.5 rounded-full shadow-lg">
            Sale
          </span>
        )}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1">
          {item.isSpicy && (
            <span className="bg-[color:var(--accent)] text-slate-950 rounded-full p-1.5 shadow-[var(--shadow-accent)]" title="Spicy">
              <HiOutlineFire size={12} />
            </span>
          )}
          {item.isVegetarian && (
            <span className="bg-green-500 text-white rounded-full p-1.5 shadow-lg" title="Vegetarian">
              <MdOutlineLocalDining size={12} />
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-[color:var(--accent)] font-medium mb-1 uppercase tracking-wide">
          {item.category?.name}
        </p>
        <h3 className="font-semibold text-[color:var(--text)] text-sm mb-1 line-clamp-1">
          {item.name}
        </h3>
        <p className="text-[color:var(--text-faint)] text-xs line-clamp-2 mb-3 flex-1 leading-relaxed">
          {item.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-[color:var(--border)]">
          <div>
            <span className="text-[color:var(--accent)] font-bold text-base">
              {formatCurrency(displayPrice)}
            </span>
            {item.discountedPrice && (
              <span className="text-[color:var(--text-faint)] text-xs line-through ml-1.5">
                {formatCurrency(item.price)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {item.ratings.count > 0 && (
              <span className="flex items-center gap-1 text-xs text-[color:var(--text-faint)] bg-[color:var(--surface-2)] px-1.5 py-0.5 rounded-full">
                <FaStar className="text-[color:var(--accent)]" size={10} />
                {item.ratings.average.toFixed(1)}
              </span>
            )}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.85 }}
              onClick={handleAddToCart}
              className="bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] text-slate-950 p-2 rounded-xl transition-colors duration-200 shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)]"
            >
              <FiShoppingCart size={14} />
            </motion.button>
          </div>
        </div>
      </div>
    </Link>
  );
}
