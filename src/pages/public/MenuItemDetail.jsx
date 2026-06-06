import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { FaStar } from "react-icons/fa";
import { FiShoppingCart, FiClock, FiArrowLeft, FiCheck } from "react-icons/fi";
import { HiOutlineFire } from "react-icons/hi";
import { MdOutlineLocalDining } from "react-icons/md";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import axiosPublic from "../../api/axiosPublic";
import useCart from "../../hooks/useCart";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Loader from "../../components/shared/Loader";
import StarRating from "../../components/shared/StarRating";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDate } from "../../utils/formatDate";

export default function MenuItemDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [addedToCart, setAddedToCart] = useState(false);

  const { data: item, isLoading } = useQuery({
    queryKey: ["menuItem", id],
    queryFn: () => axiosPublic.get(`/menu/${id}`).then((r) => r.data.data),
  });

  const { data: reviews } = useQuery({
    queryKey: ["reviews", id],
    queryFn: () => axiosPublic.get(`/reviews/menu/${id}`).then((r) => r.data.data),
  });

  const { mutate: submitReview, isLoading: submitting } = useMutation({
    mutationFn: () =>
      axiosSecure.post("/reviews", { menuItem: id, rating, comment }),
    onSuccess: () => {
      toast.success("Review submitted!");
      setRating(0);
      setComment("");
      queryClient.invalidateQueries(["reviews", id]);
      queryClient.invalidateQueries(["menuItem", id]);
    },
    onError: (err) =>
      toast.error(err.response?.data?.message || "Failed to submit review"),
  });

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!rating) return toast.error("Please select a rating");
    submitReview();
  };

  const handleAddToCart = () => {
    addToCart(item);
    setAddedToCart(true);
    toast.success(`${item.name} added to cart`);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (isLoading) return <Loader />;
  if (!item) {
    return (
      <div className="text-center py-20 text-[color:var(--text-faint)]">
        Item not found
      </div>
    );
  }

  const displayPrice = item.discountedPrice || item.price;

  return (
    <>
      <Helmet>
        <title>{item.name} — DineFlow</title>
      </Helmet>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-sm text-[color:var(--text-faint)] hover:text-[color:var(--accent)] mb-6 transition-colors duration-200 group"
          >
            <FiArrowLeft
              size={14}
              className="group-hover:-translate-x-0.5 transition-transform duration-200"
            />
            Back to Menu
          </Link>
        </motion.div>

        {/* Item detail */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden h-72 md:h-full border border-[color:var(--border)] shadow-[var(--shadow-md)] relative group"
          >
            <img
              src={item.imageURL}
              alt={item.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {item.discountedPrice && (
              <span className="absolute top-4 left-4 bg-[color:var(--danger)] text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                Sale
              </span>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-col justify-center"
          >
            <span className="text-[color:var(--accent)] text-sm font-semibold mb-1 uppercase tracking-wide">
              {item.category?.name}
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-[color:var(--text)] mb-3">
              {item.name}
            </h1>

            <div className="flex items-center gap-2 mb-4 flex-wrap">
              {item.isSpicy && (
                <span className="flex items-center gap-1 bg-[color:var(--accent-soft)] text-[color:var(--accent)] text-xs font-medium px-2.5 py-1 rounded-full">
                  <HiOutlineFire size={12} /> Spicy
                </span>
              )}
              {item.isVegetarian && (
                <span className="flex items-center gap-1 bg-emerald-500/15 text-emerald-500 text-xs font-medium px-2.5 py-1 rounded-full">
                  <MdOutlineLocalDining size={12} /> Vegetarian
                </span>
              )}
              {item.ratings.count > 0 && (
                <span className="flex items-center gap-1 bg-[color:var(--surface-2)] text-[color:var(--text-muted)] text-xs font-medium px-2.5 py-1 rounded-full">
                  <FaStar size={10} className="text-[color:var(--accent)]" /> {item.ratings.average.toFixed(1)} (
                  {item.ratings.count})
                </span>
              )}
              <span className="flex items-center gap-1 bg-[color:var(--surface-2)] text-[color:var(--text-faint)] text-xs font-medium px-2.5 py-1 rounded-full">
                <FiClock size={10} /> {item.preparationTime} min
              </span>
            </div>

            <p className="text-[color:var(--text-muted)] text-sm mb-6 leading-relaxed">
              {item.description}
            </p>

            {item.ingredients?.length > 0 && (
              <div className="mb-6">
                <p className="text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-wider mb-2">
                  Ingredients
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.ingredients.map((ing, i) => (
                    <span
                      key={i}
                      className="bg-[color:var(--surface-2)] text-[color:var(--text-muted)] border border-[color:var(--border)] text-xs px-2.5 py-0.5 rounded-full capitalize"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between mt-auto pt-5 border-t border-[color:var(--border)]">
              <div>
                <span className="text-3xl font-bold text-[color:var(--accent)]">
                  {formatCurrency(displayPrice)}
                </span>
                {item.discountedPrice && (
                  <span className="text-[color:var(--text-faint)] text-base line-through ml-2">
                    {formatCurrency(item.price)}
                  </span>
                )}
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  addedToCart
                    ? "bg-emerald-500 text-white shadow-lg"
                    : "bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] text-slate-950 shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)]"
                }`}
              >
                {addedToCart ? (
                  <>
                    <FiCheck size={16} /> Added!
                  </>
                ) : (
                  <>
                    <FiShoppingCart size={16} /> Add to Cart
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Reviews section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-t border-[color:var(--border)] pt-10"
        >
          <h2 className="text-xl font-bold text-[color:var(--text)] mb-6">
            Customer Reviews
            {reviews?.length > 0 && (
              <span className="text-[color:var(--text-faint)] font-normal text-base ml-2">
                ({reviews.length})
              </span>
            )}
          </h2>

          {/* Review form */}
          {user ? (
            <form
              onSubmit={handleReviewSubmit}
              className="bg-[color:var(--surface)] rounded-2xl p-5 md:p-6 mb-8 border border-[color:var(--border)] shadow-[var(--shadow-xs)]"
            >
              <p className="text-sm font-semibold text-[color:var(--text)] mb-3">
                Leave a Review
              </p>
              <div className="mb-3">
                <p className="text-xs text-[color:var(--text-faint)] mb-1">
                  Your Rating
                </p>
                <StarRating
                  mode="input"
                  value={rating}
                  onChange={setRating}
                  size={22}
                />
              </div>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                placeholder="Share your experience with this dish..."
                className="w-full border border-[color:var(--border)] rounded-xl px-3 py-2.5 text-sm bg-[color:var(--surface)] text-[color:var(--text)] placeholder:text-[color:var(--text-faint)] focus:outline-none input-glow resize-none mb-3"
              />
              <button
                type="submit"
                disabled={submitting}
                className="bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] disabled:opacity-60 text-slate-950 text-sm font-semibold px-6 py-2.5 rounded-xl transition-all duration-300 shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)]"
              >
                {submitting ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          ) : (
            <div className="bg-[color:var(--surface)] rounded-2xl p-6 mb-8 text-center border border-[color:var(--border)] shadow-[var(--shadow-xs)]">
              <p className="text-sm text-[color:var(--text-muted)] mb-2">
                Sign in to leave a review
              </p>
              <Link
                to="/login"
                className="text-[color:var(--accent)] text-sm font-medium hover:underline"
              >
                Sign In
              </Link>
            </div>
          )}

          {/* Reviews list */}
          {!reviews?.length ? (
            <div className="text-center py-10 text-[color:var(--text-faint)]">
              <p className="text-sm">
                No reviews yet — be the first to review!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((review, idx) => (
                <motion.div
                  key={review._id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  className="bg-[color:var(--surface)] rounded-2xl border border-[color:var(--border)] p-5 shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-sm)] transition-shadow duration-300"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[color:var(--accent)] to-[color:var(--accent-strong)] flex items-center justify-center text-sm font-bold text-white flex-shrink-0 overflow-hidden shadow-[var(--shadow-xs)]">
                        {review.user?.photoURL ? (
                          <img
                            src={review.user.photoURL}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          review.user?.name?.[0]?.toUpperCase()
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[color:var(--text)]">
                          {review.user?.name}
                        </p>
                        <p className="text-xs text-[color:var(--text-faint)]">
                          {formatDate(review.createdAt)}
                        </p>
                      </div>
                    </div>
                    <StarRating
                      mode="display"
                      value={review.rating}
                      size={12}
                    />
                  </div>
                  {review.comment && (
                    <p className="text-sm text-[color:var(--text-muted)] mt-2 leading-relaxed">
                      {review.comment}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </>
  );
}
