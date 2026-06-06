import { FiAlertTriangle, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function ConfirmModal({
  title = "Are you sure?",
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  confirmStyle = "bg-red-500 hover:bg-red-600",
  onConfirm,
  onClose,
}) {
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />
        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
          className="relative bg-[color:var(--surface)] rounded-2xl w-full max-w-sm border border-[color:var(--border)] shadow-[var(--shadow-lg)] overflow-hidden"
        >
          {/* Glass shine accent */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[color:var(--accent)] to-transparent opacity-40" />

          <div className="flex items-start justify-between px-5 py-4 border-b border-[color:var(--border)]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[color:var(--accent-soft)] flex items-center justify-center">
                <FiAlertTriangle className="text-[color:var(--accent)]" size={16} />
              </div>
              <h2 className="font-semibold text-[color:var(--text)]">{title}</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-[color:var(--text-faint)] hover:text-[color:var(--text)] hover:bg-[color:var(--surface-2)] transition-all duration-200"
            >
              <FiX size={18} />
            </button>
          </div>
          {message && (
            <div className="px-5 py-4">
              <p className="text-sm text-[color:var(--text-muted)] leading-relaxed">{message}</p>
            </div>
          )}
          <div className="flex gap-2.5 px-5 pb-5">
            <button
              onClick={onClose}
              className="flex-1 border border-[color:var(--border)] text-[color:var(--text-muted)] py-2.5 rounded-xl text-sm font-medium bg-[color:var(--surface)] hover:bg-[color:var(--surface-2)] transition-all duration-200"
            >
              {cancelLabel}
            </button>
            <button
              onClick={onConfirm}
              className={`flex-1 text-white py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-sm)] ${confirmStyle}`}
            >
              {confirmLabel}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
