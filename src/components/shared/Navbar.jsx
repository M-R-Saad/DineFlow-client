import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FiShoppingCart } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import useAuth from "../../hooks/useAuth";
import useCart from "../../hooks/useCart";
import useAdmin from "../../hooks/useAdmin";
import CartDrawer from "../order/CartDrawer";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const [isAdmin] = useAdmin();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = async () => {
    await logout();
    localStorage.removeItem("token");
    toast.success("Logged out");
    setDropdownOpen(false);
    navigate("/");
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/menu", label: "Menu" },
    { to: "/book-table", label: "Book Table" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[color:var(--surface-glass-strong)] backdrop-blur-xl shadow-[var(--shadow-sm)] border-b border-[color:var(--border)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="group flex items-center gap-1.5"
          >
            <img
              src="/df_logo_bg_removed.png"
              alt="DineFlow logo"
              className="h-11 w-auto transition-transform duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_8px_var(--accent-glow)]"
            />
            <img
              src="/df_name_bg_removed.png"
              alt="DineFlow"
              className="h-9 -ml-2 w-auto transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full ${
                      isActive
                        ? "text-[color:var(--accent)]"
                        : "text-[color:var(--text-muted)] hover:text-[color:var(--text)]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && (
                        <motion.div
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-full bg-[color:var(--accent-soft)] -z-10"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Cart button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCartOpen(true)}
              className="relative p-2 rounded-full text-[color:var(--text-muted)] hover:text-[color:var(--text)] hover:bg-[color:var(--surface-2)] transition-colors duration-200"
            >
              <FiShoppingCart size={19} />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    key="cart-badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    className="absolute -top-0.5 -right-0.5 bg-[color:var(--accent)] text-slate-950 text-[10px] font-bold rounded-full w-[18px] h-[18px] flex items-center justify-center shadow-[var(--shadow-accent)]"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* User / Sign in */}
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 rounded-full focus:outline-none"
                >
                  <img
                    src={
                      user.photoURL ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        user.displayName || "U"
                      )}&background=f97316&color=fff`
                    }
                    alt="avatar"
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-[color:var(--accent)] ring-offset-2 ring-offset-[color:var(--bg)] transition-all duration-300 hover:ring-[color:var(--accent-strong)]"
                  />
                </motion.button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -4 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      className="absolute right-0 mt-2 w-48 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] py-2 text-sm text-[color:var(--text)] shadow-[var(--shadow-lg)] z-50 overflow-hidden"
                    >
                      <div className="px-4 py-2 border-b border-[color:var(--border)]">
                        <p className="font-semibold text-[color:var(--text)] text-xs truncate">{user.displayName}</p>
                        <p className="text-[color:var(--text-faint)] text-xs truncate">{user.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2.5 hover:bg-[color:var(--surface-2)] transition-colors duration-150"
                      >
                        Profile
                      </Link>
                      <Link
                        to="/my-orders"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2.5 hover:bg-[color:var(--surface-2)] transition-colors duration-150"
                      >
                        My Orders
                      </Link>
                      <Link
                        to="/my-bookings"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2.5 hover:bg-[color:var(--surface-2)] transition-colors duration-150"
                      >
                        My Bookings
                      </Link>
                      {isAdmin && (
                        <Link
                          to="/dashboard"
                          onClick={() => setDropdownOpen(false)}
                          className="block px-4 py-2.5 text-[color:var(--accent)] font-medium hover:bg-[color:var(--surface-2)] transition-colors duration-150"
                        >
                          Dashboard
                        </Link>
                      )}
                      <hr className="my-1 border-[color:var(--border)]" />
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2.5 text-red-500 hover:bg-[color:var(--surface-2)] transition-colors duration-150"
                      >
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] text-slate-950 text-sm font-semibold px-5 py-2 rounded-full shadow-[var(--shadow-xs)] transition-all duration-300 hover:shadow-[var(--shadow-accent)] hover:-translate-y-0.5"
              >
                Sign In
              </Link>
            )}

            {/* Mobile toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="md:hidden p-2 rounded-full text-[color:var(--text-muted)] hover:text-[color:var(--text)] hover:bg-[color:var(--surface-2)] transition"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden bg-[color:var(--surface-glass-strong)] backdrop-blur-xl border-t border-[color:var(--border)]"
            >
              <div className="px-4 py-3 space-y-0.5">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === "/"}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `block rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? "bg-[color:var(--accent-soft)] text-[color:var(--accent)]"
                            : "text-[color:var(--text-muted)] hover:text-[color:var(--text)] hover:bg-[color:var(--surface-2)]"
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
