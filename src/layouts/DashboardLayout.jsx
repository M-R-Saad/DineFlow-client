import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  MdDashboard, MdRestaurantMenu, MdCategory,
  MdInventory, MdPeople, MdRateReview,
} from "react-icons/md";
import { FiShoppingBag, FiCalendar, FiMenu, FiX, FiLogOut, FiArrowLeft } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import useAuth from "../hooks/useAuth";

const NAV_ITEMS = [
  { to: "/dashboard",              label: "Dashboard",    icon: MdDashboard,       end: true },
  { to: "/dashboard/menu",         label: "Menu Items",   icon: MdRestaurantMenu },
  { to: "/dashboard/categories",   label: "Categories",   icon: MdCategory },
  { to: "/dashboard/orders",       label: "Orders",       icon: FiShoppingBag },
  { to: "/dashboard/bookings",     label: "Bookings",     icon: FiCalendar },
  { to: "/dashboard/inventory",    label: "Inventory",    icon: MdInventory },
  { to: "/dashboard/users",        label: "Users",        icon: MdPeople },
  { to: "/dashboard/testimonials", label: "Testimonials", icon: MdRateReview },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    localStorage.removeItem("token");
    toast.success("Logged out");
    navigate("/");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-[color:var(--border)]">
        <div className="flex items-center gap-2">
          <img
            src="/df_logo_bg_removed.png"
            alt="DineFlow logo"
            className="h-10 -ml-3 w-auto"
          />
          <img
            src="/df_name_bg_removed.png"
            alt="DineFlow"
            className="h-7 -ml-3 w-auto"
          />
          <span className="text-[10px] text-[color:var(--accent)] bg-[color:var(--accent-soft)] px-2 py-0.5 rounded-full font-semibold border border-[color:var(--accent)]/30">
            Admin
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-[color:var(--accent)] text-slate-950 shadow-[var(--shadow-accent)]"
                  : "text-[color:var(--text-muted)] hover:bg-[color:var(--surface-3)] hover:text-[color:var(--text)]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[color:var(--accent-strong)] rounded-r-full -ml-3"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon size={18} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Back to site */}
      <div className="px-3 py-2">
        <NavLink
          to="/"
          className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-[color:var(--text-faint)] hover:bg-[color:var(--surface-3)] hover:text-[color:var(--text)] transition-all duration-200"
        >
          <FiArrowLeft size={16} />
          Back to site
        </NavLink>
      </div>

      {/* User + logout */}
      <div className="px-4 py-4 border-t border-[color:var(--border)]">
        <div className="flex items-center gap-2.5 mb-3">
          <img
            src={user?.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.displayName || "A")}&background=f97316&color=fff`}
            alt="avatar"
            className="w-9 h-9 rounded-full object-cover border-2 border-[color:var(--accent)] shadow-[var(--shadow-xs)]"
          />
          <div className="min-w-0">
            <p className="text-[color:var(--text)] text-xs font-semibold truncate">{user?.displayName || "Admin"}</p>
            <p className="text-[color:var(--text-faint)] text-xs truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-[color:var(--text-faint)] hover:text-[color:var(--danger)] text-sm transition-colors duration-200 w-full px-1 py-1"
        >
          <FiLogOut size={15} /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-[color:var(--bg)] text-[color:var(--text)] overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-[color:var(--surface-glass-strong)] backdrop-blur-xl border-r border-[color:var(--border)] flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 h-full w-60 bg-[color:var(--surface)] border-r border-[color:var(--border)] z-50 flex flex-col md:hidden shadow-[var(--shadow-lg)]"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile top bar */}
        <header className="md:hidden bg-[color:var(--surface-glass-strong)] backdrop-blur-xl border-b border-[color:var(--border)] px-4 py-3 flex items-center flex-shrink-0 shadow-[var(--shadow-xs)]">
          <button
            className="p-2 rounded-lg text-[color:var(--text-muted)] hover:text-[color:var(--text)] hover:bg-[color:var(--surface-2)] transition-all duration-200"
            onClick={() => setSidebarOpen(true)}
          >
            <FiMenu size={20} />
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-5 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
