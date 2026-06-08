import { useRef, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const TEAM = [
  { name: "Arif Hossain", role: "Head Chef", emoji: "👨‍🍳", image: "/head_chef.jpg" },
  { name: "Nadia Islam", role: "Pastry Chef", emoji: "👩‍🍳", image: "/pastry_chef.jpg" },
  { name: "Kamal Ahmed", role: "Restaurant Manager", emoji: "🧑‍💼", image: "/manager.jpg" },
];

const STATS = [
  { value: 5, suffix: "+", label: "Years of Service" },
  { value: 120, suffix: "+", label: "Menu Items" },
  { value: 10, suffix: "k+", label: "Happy Customers" },
  { value: 4.8, suffix: "★", label: "Average Rating", decimals: 1 },
];

function AnimatedCounter({ value, suffix = "", decimals = 0 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1500;
    const steps = 40;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <>
      <Helmet>
        <title>About — DineFlow</title>
      </Helmet>

      {/* Hero */}
      <div className="relative overflow-hidden py-20 text-center">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[color:var(--surface-2)] to-[color:var(--bg)]" />
        <div className="absolute -top-20 left-[20%] w-56 h-56 bg-[color:var(--accent-soft)] rounded-full blur-[100px] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[color:var(--accent)] text-sm font-semibold uppercase tracking-[0.2em] mb-2">
            About Us
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-[color:var(--text)] mb-3">
            Our Story
          </h1>
          <p className="text-[color:var(--text-muted)] text-sm max-w-xl mx-auto leading-relaxed">
            DineFlow was born from a simple belief — great food should come with
            a great experience, from the first click to the last bite.
          </p>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[color:var(--accent)] via-orange-500 to-[color:var(--accent-strong)] py-12">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
            backgroundSize: "20px 20px",
          }}
        />
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center relative z-10">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <p className="text-3xl md:text-4xl font-extrabold text-white">
                <AnimatedCounter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} />
              </p>
              <p className="text-white/70 text-sm mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mission */}
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[color:var(--accent)] text-sm font-semibold uppercase tracking-[0.2em] mb-2">
            Our Mission
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[color:var(--text)] mb-4">
            Food That Brings People Together
          </h2>
          <p className="text-[color:var(--text-muted)] text-sm leading-relaxed">
            We source the freshest local ingredients every morning and craft each
            dish with care. Whether you're ordering for delivery, picking up, or
            dining with us in person, we want every meal to feel like it was made
            just for you.
          </p>
        </motion.div>
      </div>

      {/* Team */}
      <div className="relative overflow-hidden py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--bg)] via-[color:var(--surface-2)] to-[color:var(--bg)] -z-10" />
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-[color:var(--accent)] text-sm font-semibold uppercase tracking-[0.2em] mb-2">
              The Team
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[color:var(--text)]">
              Meet the People Behind DineFlow
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="bg-[color:var(--surface)] rounded-2xl p-10 text-center shadow-[var(--shadow-xs)] border border-[color:var(--border)] hover:shadow-[var(--shadow-md)] hover:border-[color:var(--border-glow)] transition-all duration-300 group"
              >
                <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-[color:var(--accent-soft)] to-[color:var(--surface-2)] flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300 shadow-[var(--shadow-xs)] overflow-hidden border-4 border-[color:var(--surface)] ring-2 ring-[color:var(--border)]">
                  {member.image ? (
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    member.emoji
                  )}
                </div>
                <p className="font-bold text-[color:var(--text)] text-lg">
                  {member.name}
                </p>
                <p className="text-sm text-[color:var(--accent)] mt-1 font-medium">
                  {member.role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-xl md:text-2xl font-bold text-[color:var(--text)] mb-4">
            Ready to Experience DineFlow?
          </h2>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] text-slate-950 px-7 py-3 rounded-full font-semibold text-sm transition-all duration-300 shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)] hover:-translate-y-0.5"
            >
              Browse Menu
              <FiArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
            <Link
              to="/book-table"
              className="inline-flex items-center gap-2 border border-[color:var(--border)] text-[color:var(--text)] hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] px-7 py-3 rounded-full font-semibold text-sm transition-all duration-300"
            >
              Book a Table
            </Link>
          </div>
        </motion.div>
      </div>
    </>
  );
}
