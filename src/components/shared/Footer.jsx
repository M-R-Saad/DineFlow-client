import { Link } from "react-router-dom";
import { FiMapPin, FiPhone, FiMail, FiArrowRight } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { motion } from "framer-motion";

const SOCIALS = [
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
];

const LINKS = [
  { to: "/menu", label: "Menu" },
  { to: "/book-table", label: "Book a Table" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden">
      {/* Top gradient divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[color:var(--accent)] to-transparent opacity-40" />

      <div className="bg-[color:var(--surface-2)] pt-16 pb-8">
        {/* Decorative blurs */}
        <div className="absolute top-0 left-[-10%] w-72 h-72 bg-[color:var(--accent-soft)] rounded-full blur-[120px] opacity-30 pointer-events-none" />
        <div className="absolute bottom-0 right-[-5%] w-56 h-56 bg-[color:var(--accent-2)] rounded-full blur-[100px] opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-flex items-center gap-2 group mb-3">
                <img
                  src="/df_logo_bg_removed.png"
                  alt="DineFlow logo"
                  className="h-11 -ml-3 w-auto transition-transform duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_8px_var(--accent-glow)]"
                />
                <img
                  src="/df_name_bg_removed.png"
                  alt="DineFlow"
                  className="h-9 -ml-2 w-auto transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </Link>
              <p className="text-[color:var(--text-faint)] text-sm leading-relaxed mb-5">
                A modern dining experience — great food, seamless service,
                unforgettable moments.
              </p>
              {/* Social icons */}
              <div className="flex gap-2">
                {SOCIALS.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-9 h-9 rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] flex items-center justify-center text-[color:var(--text-faint)] hover:text-[color:var(--accent)] hover:border-[color:var(--accent)] hover:shadow-[var(--shadow-accent)] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-[color:var(--text)] font-semibold mb-4 text-sm uppercase tracking-widest">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {LINKS.map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="group flex items-center gap-2 text-sm text-[color:var(--text-muted)] hover:text-[color:var(--accent)] transition-all duration-200"
                    >
                      <FiArrowRight
                        size={12}
                        className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                      />
                      <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                        {label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-[color:var(--text)] font-semibold mb-4 text-sm uppercase tracking-widest">
                Contact
              </h4>
              <div className="space-y-3">
                {[
                  { icon: FiMapPin, text: "Dhanmondi, Dhaka, Bangladesh" },
                  { icon: FiPhone, text: "+880 1700 000000" },
                  { icon: FiMail, text: "hello@dineflow.com" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-2.5 text-sm text-[color:var(--text-muted)]">
                    <Icon size={14} className="text-[color:var(--accent)] mt-0.5 flex-shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Opening Hours */}
            <div>
              <h4 className="text-[color:var(--text)] font-semibold mb-4 text-sm uppercase tracking-widest">
                Hours
              </h4>
              <div className="space-y-2 text-sm text-[color:var(--text-muted)]">
                <div className="flex justify-between">
                  <span>Sun – Thu</span>
                  <span className="text-[color:var(--text)]">11am – 11pm</span>
                </div>
                <div className="flex justify-between">
                  <span>Fri – Sat</span>
                  <span className="text-[color:var(--text)]">11am – 12am</span>
                </div>
                <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  Open Now
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-[color:var(--border)] pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs text-[color:var(--text-faint)]">
              © {new Date().getFullYear()} DineFlow. All rights reserved.
            </p>
            <div className="flex gap-4 text-xs text-[color:var(--text-faint)]">
              <a href="#" className="hover:text-[color:var(--accent)] transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="hover:text-[color:var(--accent)] transition-colors duration-200">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
