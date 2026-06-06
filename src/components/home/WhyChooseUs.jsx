import { motion } from "framer-motion";
import { FiDroplet, FiZap, FiCalendar, FiStar } from "react-icons/fi";

const features = [
  {
    icon: FiDroplet,
    title: "Fresh Ingredients",
    desc: "We source locally every morning for the freshest possible flavors.",
    color: "emerald",
    gradient: "from-emerald-500/20 to-emerald-500/5",
  },
  {
    icon: FiZap,
    title: "Fast Delivery",
    desc: "Your order delivered hot to your door in 40 minutes or less.",
    color: "amber",
    gradient: "from-amber-500/20 to-amber-500/5",
  },
  {
    icon: FiCalendar,
    title: "Easy Booking",
    desc: "Reserve your table in seconds — no phone calls needed.",
    color: "sky",
    gradient: "from-sky-500/20 to-sky-500/5",
  },
  {
    icon: FiStar,
    title: "Top Rated",
    desc: "Consistently rated 4.8+ by hundreds of happy customers.",
    color: "orange",
    gradient: "from-orange-500/20 to-orange-500/5",
  },
];

const iconColors = {
  emerald: "text-emerald-500",
  amber: "text-amber-500",
  sky: "text-sky-500",
  orange: "text-orange-500",
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function WhyChooseUs() {
  return (
    <section className="py-20 relative isolate overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--surface-2)] via-[color:var(--bg)] to-[color:var(--bg)] -z-10" />
      <div className="absolute top-0 left-[-15%] w-96 h-96 bg-[color:var(--accent-2)] rounded-full blur-[160px] opacity-[0.06] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-[color:var(--accent)] text-sm font-semibold uppercase tracking-[0.2em] mb-2">
            Why Us
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[color:var(--text)] mb-3">
            Why Choose DineFlow
          </h2>
          <div className="w-16 h-1 bg-[color:var(--accent)] rounded-full mx-auto opacity-60" />
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={itemVariants}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group relative bg-[color:var(--surface)] rounded-2xl p-6 text-center border border-[color:var(--border)] shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-md)] hover:border-[color:var(--border-glow)] transition-all duration-300 overflow-hidden"
            >
              {/* Subtle gradient top bar */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${f.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div
                className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${f.gradient} ${iconColors[f.color]} shadow-[var(--shadow-xs)] group-hover:scale-110 transition-transform duration-300`}
              >
                <f.icon size={24} />
              </div>
              <h3 className="font-semibold text-[color:var(--text)] mb-1.5 text-base">
                {f.title}
              </h3>
              <p className="text-[color:var(--text-muted)] text-sm leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}