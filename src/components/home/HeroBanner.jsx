import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiStar, FiClock } from "react-icons/fi";

const SLIDES = [
  {
    image: "/food1.jpg",
    emoji: "🍛",
    heading: ["Great Food,", "Seamless Experience"],
    subtitle:
      "Fresh ingredients, bold flavors, and a dining experience designed around you. Order online or book your table today.",
    accent: "Seamless Experience",
  },
  {
    image: "/fresh1.jpg",
    emoji: "🥗",
    heading: ["Farm Fresh,", "Always Delicious"],
    subtitle:
      "Locally sourced ingredients prepared by our expert chefs. Taste the freshness in every single bite.",
    accent: "Always Delicious",
  },
  {
    image: "/dessert1.jpg",
    emoji: "🍰",
    heading: ["Sweet Endings,", "Perfect Moments"],
    subtitle:
      "Handcrafted desserts and pastries that make every meal memorable. Indulge in pure sweetness.",
    accent: "Perfect Moments",
  },
  {
    image: "/booking1.jpg",
    emoji: "☕",
    heading: ["Reserve Your", "Special Evening"],
    subtitle:
      "Book your table with a single click. Candlelit ambiance, curated menus, and world-class service await.",
    accent: "Special Evening",
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (index) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[current];

  return (
    <section className="relative isolate w-full min-h-[92vh] flex items-center overflow-hidden">
      {/* Background slides with Ken Burns zoom and fade */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 -z-10 bg-slate-950"
        >
          <motion.img
            key={`img-${current}`}
            src={slide.image}
            alt={slide.heading.join(" ")}
            initial={{ scale: 1.15, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.6 }}
            exit={{ opacity: 0 }}
            transition={{
              scale: { duration: 6, ease: "easeOut" },
              opacity: { duration: 0.8 }
            }}
            className="w-full h-full object-cover object-center pointer-events-none select-none"
          />
          {/* Ken Burns emoji float */}
          <motion.div
            animate={{ scale: [1, 1.15], x: [0, -20], y: [0, -10] }}
            transition={{ duration: 12, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            className="absolute inset-0 flex items-center justify-center opacity-[0.04] text-[40vw] select-none pointer-events-none"
          >
            {slide.emoji}
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Dark overlay gradient — ensures white text is always readable regardless of theme */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/65 -z-10" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 w-full py-20 md:py-0">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Welcome to DineFlow
          </motion.div>

          {/* Heading */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`heading-${current}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-5">
                {slide.heading.map((line, i) => (
                  <motion.span
                    key={`${current}-${i}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="block"
                  >
                    {line.includes(slide.accent) ? (
                      <span className="gradient-text">{line}</span>
                    ) : (
                      line
                    )}
                  </motion.span>
                ))}
              </h1>
            </motion.div>
          </AnimatePresence>

          {/* Subtitle */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`subtitle-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-white/60 text-base md:text-lg mb-8 max-w-lg leading-relaxed"
            >
              {slide.subtitle}
            </motion.p>
          </AnimatePresence>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] text-slate-950 px-7 py-3 rounded-full font-semibold text-sm shadow-[var(--shadow-accent)] hover:shadow-[var(--shadow-accent-lg)] transition-all duration-300 hover:-translate-y-0.5"
            >
              Order Now
              <FiArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
            <Link
              to="/book-table"
              className="inline-flex items-center gap-2 border border-white/30 text-white hover:bg-white/10 hover:border-white/50 px-7 py-3 rounded-full font-semibold text-sm backdrop-blur-sm transition-all duration-300"
            >
              Book a Table
            </Link>
          </motion.div>
        </div>

        {/* Floating info badges */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="hidden lg:flex flex-col gap-3 absolute right-8 top-1/2 -translate-y-1/2"
        >
          {[
            { icon: FiStar, text: "4.8★ Rated", sub: "500+ reviews" },
            { icon: FiClock, text: "Open Now", sub: "11am – 11pm" },
          ].map((badge, i) => (
            <motion.div
              key={badge.text}
              animate={{ y: [0, -6, 0] }}
              transition={{
                delay: i * 0.5,
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-4 py-3 text-white"
            >
              <div className="w-9 h-9 rounded-xl bg-[color:var(--accent)]/20 flex items-center justify-center">
                <badge.icon size={16} className="text-[color:var(--accent)]" />
              </div>
              <div>
                <p className="text-sm font-semibold">{badge.text}</p>
                <p className="text-xs text-white/50">{badge.sub}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === current
                ? "w-8 bg-[color:var(--accent)]"
                : "w-3 bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[color:var(--bg)] to-transparent pointer-events-none" />
    </section>
  );
}
