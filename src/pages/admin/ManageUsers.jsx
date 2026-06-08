import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import toast from "react-hot-toast";
import { FiSearch, FiShield, FiUserX, FiUserCheck, FiUsers } from "react-icons/fi";
import { MdAdminPanelSettings } from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import ConfirmModal from "../../components/shared/ConfirmModal";
import { formatDate } from "../../utils/formatDate";

const ROLE_STYLES = {
  admin: "bg-[color:var(--accent-soft)] text-[color:var(--accent)] border border-[color:var(--accent)]",
  staff: "bg-sky-500/15 text-sky-500 border border-sky-500/30",
  customer: "bg-[color:var(--surface-2)] text-[color:var(--text-muted)] border border-[color:var(--border)]",
};

const ROLE_OPTIONS = ["customer", "staff", "admin"];

// Click-to-toggle role dropdown
function RoleDropdown({ userId, currentRole, onChangeRole }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        title="Change role"
        onClick={() => setOpen(!open)}
        className={`p-1.5 rounded-lg transition-all duration-200 ${
          open
            ? "text-[color:var(--accent)] bg-[color:var(--accent-soft)]"
            : "text-[color:var(--text-faint)] hover:text-[color:var(--accent)] hover:bg-[color:var(--accent-soft)]"
        }`}
      >
        <MdAdminPanelSettings size={16} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 top-9 bg-[color:var(--surface)] border border-[color:var(--border)] rounded-xl shadow-[var(--shadow-lg)] py-1 z-20 w-32 overflow-hidden"
          >
            {ROLE_OPTIONS.filter((r) => r !== currentRole).map((r) => (
              <button
                key={r}
                onClick={() => {
                  setOpen(false);
                  onChangeRole(userId, r);
                }}
                className="block w-full text-left px-3.5 py-2 text-xs text-[color:var(--text-muted)] hover:bg-[color:var(--surface-2)] hover:text-[color:var(--text)] capitalize transition-colors duration-150"
              >
                Make {r}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ManageUsers() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { user: currentUser } = useAuth();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [confirmAction, setConfirmAction] = useState(null);

  const { data: users, isLoading } = useQuery({
    queryKey: ["allUsers"],
    queryFn: () => axiosSecure.get("/users").then((r) => r.data.data),
  });

  const { mutate: updateRole } = useMutation({
    mutationFn: ({ id, role }) => axiosSecure.patch(`/users/${id}/role`, { role }),
    onSuccess: () => {
      toast.success("Role updated");
      queryClient.invalidateQueries(["allUsers"]);
    },
    onError: () => toast.error("Failed to update role"),
  });

  const { mutate: updateStatus } = useMutation({
    mutationFn: ({ id, isActive }) => axiosSecure.patch(`/users/${id}/status`, { isActive }),
    onSuccess: () => {
      toast.success("User status updated");
      queryClient.invalidateQueries(["allUsers"]);
    },
    onError: () => toast.error("Failed to update status"),
  });

  const handleRoleChange = (id, role) => {
    setConfirmAction({
      title: "Change Role",
      message: `Are you sure you want to change this user's role to "${role}"?`,
      confirmLabel: `Make ${role}`,
      confirmStyle: "bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)]",
      onConfirm: () => {
        updateRole({ id, role });
        setConfirmAction(null);
      },
    });
  };

  const handleStatusToggle = (user) => {
    const action = user.isActive ? "deactivate" : "activate";
    setConfirmAction({
      title: user.isActive ? "Deactivate User" : "Activate User",
      message: `Are you sure you want to ${action} ${user.name}? ${
        user.isActive
          ? "They will no longer be able to log in."
          : "They will regain access to their account."
      }`,
      confirmLabel: user.isActive ? "Deactivate" : "Activate",
      confirmStyle: user.isActive
        ? "bg-red-500 hover:bg-red-600"
        : "bg-emerald-500 hover:bg-emerald-600",
      onConfirm: () => {
        updateStatus({ id: user._id, isActive: !user.isActive });
        setConfirmAction(null);
      },
    });
  };

  const filtered = users?.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "all" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <>
      <Helmet><title>Users — DineFlow Admin</title></Helmet>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <h1 className="text-xl font-bold text-[color:var(--text)]">Users</h1>
        <p className="text-sm text-[color:var(--text-faint)] mt-0.5">Manage customer and staff accounts</p>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[color:var(--text-faint)]" size={14} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="pl-9 pr-3 py-2 border border-[color:var(--border)] rounded-xl text-sm bg-[color:var(--surface)] text-[color:var(--text)] placeholder:text-[color:var(--text-faint)] focus:outline-none input-glow w-64"
          />
        </div>
        <div className="flex gap-1.5">
          {["all", ...ROLE_OPTIONS].map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 capitalize border ${
                roleFilter === r
                  ? "text-[color:var(--accent)] border-[color:var(--accent)] bg-[color:var(--accent-soft)] shadow-[var(--shadow-accent)] font-semibold"
                  : "bg-[color:var(--surface)] text-[color:var(--text-muted)] border-[color:var(--border)] hover:border-[color:var(--accent)] hover:text-[color:var(--text)]"
              }`}
            >
              {roleFilter === r && (
                <motion.div
                  layoutId="user-filter-active"
                  className="absolute inset-0 rounded-full bg-[color:var(--accent-soft)] border border-[color:var(--accent)]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  style={{ zIndex: -1 }}
                />
              )}
              <span className="relative z-10">{r}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Stats row */}
      {users && (
        <div className="grid grid-cols-3 gap-3 mb-5">
          {ROLE_OPTIONS.map((role) => {
            const count = users.filter((u) => u.role === role).length;
            return (
              <motion.div
                key={role}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[color:var(--surface)] rounded-xl border border-[color:var(--border)] px-4 py-3 shadow-[var(--shadow-xs)] hover:border-[color:var(--border-glow)] transition-all duration-300"
              >
                <p className="text-2xl font-bold text-[color:var(--text)]">{count}</p>
                <p className="text-xs text-[color:var(--text-faint)] capitalize mt-0.5">{role}s</p>
              </motion.div>
            );
          })}
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-20 text-[color:var(--text-faint)] text-sm">Loading...</div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="bg-[color:var(--surface)] rounded-2xl border border-[color:var(--border)] shadow-[var(--shadow-xs)] overflow-hidden"
        >
          <table className="w-full text-sm">
            <thead className="bg-[color:var(--surface-2)] border-b border-[color:var(--border)]">
              <tr>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-wide">User</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-wide hidden md:table-cell">Joined</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-wide">Role</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-wide hidden lg:table-cell">Status</th>
                <th className="text-right px-5 py-3 text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[color:var(--border)]">
              {filtered?.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-10 text-[color:var(--text-faint)]">
                    <div className="w-12 h-12 rounded-full bg-[color:var(--surface-2)] flex items-center justify-center mx-auto mb-2">
                      <FiUsers size={20} className="opacity-30" />
                    </div>
                    No users found
                  </td>
                </tr>
              ) : (
                filtered?.map((u) => {
                  const isSelf = u.email === currentUser?.email;
                  return (
                    <tr key={u._id} className={`hover:bg-[color:var(--surface-2)] transition-colors duration-150 ${!u.isActive ? "opacity-60" : ""}`}>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={u.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=f97316&color=fff&size=32`}
                            alt={u.name}
                            className="w-8 h-8 rounded-full object-cover flex-shrink-0 border border-[color:var(--border)] shadow-[var(--shadow-xs)]"
                          />
                          <div className="min-w-0">
                            <p className="font-medium text-[color:var(--text)] truncate">
                              {u.name}
                              {isSelf && <span className="ml-1 text-xs text-[color:var(--accent)]">(you)</span>}
                            </p>
                            <p className="text-xs text-[color:var(--text-faint)] truncate">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-[color:var(--text-faint)] text-xs hidden md:table-cell">
                        {formatDate(u.createdAt)}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${ROLE_STYLES[u.role]}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 hidden lg:table-cell">
                        <span className={`inline-flex items-center gap-1 text-xs font-medium ${u.isActive ? "text-emerald-500" : "text-red-400"}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${u.isActive ? "bg-emerald-500" : "bg-red-400"}`} />
                          {u.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1.5">
                          {!isSelf && (
                            <>
                              <RoleDropdown
                                userId={u._id}
                                currentRole={u.role}
                                onChangeRole={handleRoleChange}
                              />
                              <button
                                onClick={() => handleStatusToggle(u)}
                                title={u.isActive ? "Deactivate user" : "Activate user"}
                                className={`p-1.5 rounded-lg transition-all duration-200 ${
                                  u.isActive
                                    ? "text-[color:var(--text-faint)] hover:text-[color:var(--danger)] hover:bg-red-500/10"
                                    : "text-[color:var(--text-faint)] hover:text-emerald-500 hover:bg-emerald-500/10"
                                }`}
                              >
                                {u.isActive ? <FiUserX size={14} /> : <FiUserCheck size={14} />}
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </motion.div>
      )}

      {/* Custom confirm modal */}
      {confirmAction && (
        <ConfirmModal
          title={confirmAction.title}
          message={confirmAction.message}
          confirmLabel={confirmAction.confirmLabel}
          confirmStyle={confirmAction.confirmStyle}
          onConfirm={confirmAction.onConfirm}
          onClose={() => setConfirmAction(null)}
        />
      )}
    </>
  );
}
