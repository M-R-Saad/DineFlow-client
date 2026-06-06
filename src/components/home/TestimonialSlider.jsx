import { useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { motion, useInView } from "framer-motion";
import axiosPublic from "../../api/axiosPublic";

export default function TestimonialSlider() {
  const { data: testimonials } = useQuery({
    queryKey: ["testimonials"],
    queryFn: () => axiosPublic.get("/testimonials").then((r) => r.data.data),
  });

  const scrollRef = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir * 340,
        behavior: "smooth",
      });
    }
  };

  if (!testimonials?.length) return null;

  return (
    <section ref={sectionRef} className="py-20 bg-[color:var(--bg)] relative isolate overflow-hidden">
      {/* Decorative */}
      <div className="absolute bottom-0 right-[-8%] w-64 h-64 bg-[color:var(--accent-soft)] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <p className="text-[color:var(--accent)] text-sm font-semibold uppercase tracking-[0.2em] mb-2">
              Reviews
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[color:var(--text)]">
              What Our Customers Say
            </h2>
          </div>
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scroll(-1)}
              className="w-10 h-10 rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] flex items-center justify-center text-[color:var(--text-muted)] hover:text-[color:var(--accent)] hover:border-[color:var(--accent)] shadow-[var(--shadow-xs)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <FiChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-10 h-10 rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] flex items-center justify-center text-[color:var(--text-muted)] hover:text-[color:var(--accent)] hover:border-[color:var(--accent)] shadow-[var(--shadow-xs)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* Horizontal scrolling cards */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {testimonials.slice(0, 8).map((t, idx) => (
            <motion.div
              key={t._id}
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: idx * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="snap-start flex-shrink-0 w-[300px] md:w-[340px]"
            >
              <div className="h-full bg-[color:var(--surface)] rounded-2xl p-6 border border-[color:var(--border)] shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-md)] hover:border-[color:var(--border-glow)] transition-all duration-300 relative overflow-hidden group">
                {/* Quote decoration */}
                <FaQuoteLeft
                  size={40}
                  className="absolute top-4 right-4 text-[color:var(--accent)] opacity-[0.07] group-hover:opacity-[0.12] transition-opacity duration-300"
                />

                {/* Stars */}
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar
                      key={i}
                      size={13}
                      className={
                        i < t.rating
                          ? "text-[color:var(--accent)]"
                          : "text-[color:var(--surface-3)]"
                      }
                    />
                  ))}
                </div>

                {/* Message */}
                <p className="text-[color:var(--text-muted)] text-sm mb-5 italic leading-relaxed line-clamp-4">
                  "{t.message}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mt-auto pt-4 border-t border-[color:var(--border)]">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[color:var(--accent)] to-[color:var(--accent-strong)] flex items-center justify-center text-sm font-bold text-white shadow-[var(--shadow-accent)]">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[color:var(--text)]">
                      {t.name}
                    </p>
                    {t.designation && (
                      <p className="text-xs text-[color:var(--text-faint)]">
                        {t.designation}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
