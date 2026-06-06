import { FiAlertCircle, FiRefreshCw } from "react-icons/fi";

export default function ErrorMessage({ message = "Something went wrong", onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <FiAlertCircle size={40} className="text-[color:var(--danger)] mb-3" />
      <p className="text-[color:var(--text)] font-medium mb-1">Something went wrong</p>
      <p className="text-[color:var(--text-muted)] text-sm mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-1.5 text-sm text-[color:var(--accent)] hover:text-[color:var(--accent-strong)] font-medium transition"
        >
          <FiRefreshCw size={13} /> Try again
        </button>
      )}
    </div>
  );
}
