import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import StarRating from "../../components/shared/StarRating";
import { Link } from "react-router-dom";

const INFO = [
  {
    icon: FiMapPin,
    label: "Address",
    value: "House 12, Road 5, Dhanmondi, Dhaka 1205",
  },
  { icon: FiPhone, label: "Phone", value: "+880 1700-000000" },
  { icon: FiMail, label: "Email", value: "hello@dineflow.com" },
  {
    icon: FiClock,
    label: "Hours",
    value: "Sun – Thu: 11am – 11pm\nFri – Sat: 11am – 12am",
  },
];

export default function Contact() {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const { mutate: submitTestimonial, isLoading } = useMutation({
    mutationFn: (data) =>
      axiosSecure.post("/testimonials", { ...data, rating }),
    onSuccess: () => {
      toast.success("Thank you! Your review has been submitted for approval.");
      reset();
      setRating(0);
      setSubmitted(true);
    },
    onError: (err) =>
      toast.error(err.response?.data?.message || "Submission failed"),
  });

  const onSubmit = (data) => {
    if (!rating) return toast.error("Please select a rating");
    submitTestimonial(data);
  };

  return (
    <>
      <Helmet>
        <title>Contact — DineFlow</title>
      </Helmet>

      {/* Header */}
      <div className="relative overflow-hidden py-16 text-center">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[color:var(--surface-2)] to-[color:var(--bg)]" />
        <div className="absolute -top-16 right-[20%] w-40 h-40 bg-[color:var(--accent-soft)] rounded-full blur-[80px] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[color:var(--accent)] text-sm font-semibold uppercase tracking-[0.2em] mb-2">
            Contact
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-[color:var(--text)] mb-2">
            Get in Touch
          </h1>
          <p className="text-[color:var(--text-muted)] text-sm">
            We'd love to hear from you
          </p>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h2 className="text-lg font-bold text-[color:var(--text)] mb-6">
            Contact Information
          </h2>
          <div className="space-y-5">
            {INFO.map(({ icon: Icon, label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                className="flex items-start gap-3.5 group"
              >
                <div className="w-10 h-10 bg-[color:var(--accent-soft)] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[color:var(--accent)] group-hover:shadow-[var(--shadow-accent)] transition-all duration-300">
                  <Icon
                    size={16}
                    className="text-[color:var(--accent)] group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <div>
                  <p className="text-xs text-[color:var(--text-faint)] font-medium uppercase tracking-wide">
                    {label}
                  </p>
                  <p className="text-sm text-[color:var(--text)] whitespace-pre-line mt-0.5">
                    {value}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonial form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2 className="text-lg font-bold text-[color:var(--text)] mb-6">
            Share Your Experience
          </h2>

          {!user ? (
            <div className="bg-[color:var(--surface)] rounded-2xl p-8 text-center border border-[color:var(--border)] shadow-[var(--shadow-xs)]">
              <div className="text-4xl mb-3">✍️</div>
              <p className="text-sm text-[color:var(--text-muted)] mb-3">
                Sign in to leave a review
              </p>
              <Link
                to="/login"
                className="inline-flex items-center gap-1 text-[color:var(--accent)] text-sm font-medium hover:underline"
              >
                Sign In
              </Link>
            </div>
          ) : submitted ? (
            <div className="bg-emerald-500/10 rounded-2xl p-8 text-center border border-emerald-500/20">
              <div className="text-4xl mb-3">🎉</div>
              <p className="font-semibold text-[color:var(--text)] mb-1">
                Thank you for your review!
              </p>
              <p className="text-sm text-[color:var(--text-muted)] mb-4">
                It will appear on our homepage once approved.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-sm text-[color:var(--accent)] hover:underline font-medium"
              >
                Submit another
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4 bg-[color:var(--surface)] rounded-2xl p-6 border border-[color:var(--border)] shadow-[var(--shadow-xs)]"
            >
              <div>
                <label className="block text-sm font-medium text-[color:var(--text)] mb-1">
                  Your Name
                </label>
                <input
                  {...register("name", { required: "Name is required" })}
                  defaultValue={user?.displayName || ""}
                  className="w-full border border-[color:var(--border)] rounded-xl px-3.5 py-2.5 text-sm bg-[color:var(--surface)] text-[color:var(--text)] placeholder:text-[color:var(--text-faint)] focus:outline-none input-glow"
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[color:var(--text)] mb-1">
                  Designation{" "}
                  <span className="text-[color:var(--text-faint)] font-normal text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  {...register("designation")}
                  className="w-full border border-[color:var(--border)] rounded-xl px-3.5 py-2.5 text-sm bg-[color:var(--surface)] text-[color:var(--text)] placeholder:text-[color:var(--text-faint)] focus:outline-none input-glow"
                  placeholder="e.g. Food Blogger, Regular Customer"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[color:var(--text)] mb-2">
                  Your Rating
                </label>
                <StarRating
                  mode="input"
                  value={rating}
                  onChange={setRating}
                  size={24}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[color:var(--text)] mb-1">
                  Your Review
                </label>
                <textarea
                  {...register("message", {
                    required: "Please write a review",
                    minLength: { value: 20, message: "Min 20 characters" },
                  })}
                  rows={4}
                  placeholder="Tell us about your experience..."
                  className="w-full border border-[color:var(--border)] rounded-xl px-3.5 py-2.5 text-sm bg-[color:var(--surface)] text-[color:var(--text)] placeholder:text-[color:var(--text-faint)] focus:outline-none input-glow resize-none"
                />
                {errors.message && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] disabled:opacity-60 text-slate-950 font-semibold py-3 rounded-xl transition-all duration-300 text-sm shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)]"
              >
                {isLoading ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </>
  );
}
