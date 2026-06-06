import { useState, useEffect } from "react";
import { FiSearch, FiX } from "react-icons/fi";

export default function MenuSearch({ onSearch }) {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => onSearch(value), 400);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div
      className={`relative transition-all duration-300 ${
        focused ? "w-full max-w-md" : "w-full max-w-sm"
      }`}
    >
      <FiSearch
        className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
          focused ? "text-[color:var(--accent)]" : "text-[color:var(--text-faint)]"
        }`}
        size={16}
      />
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Search dishes..."
        className="w-full pl-10 pr-9 py-2.5 border border-[color:var(--border)] rounded-full text-sm bg-[color:var(--surface)] text-[color:var(--text)] placeholder:text-[color:var(--text-faint)] focus:outline-none input-glow transition-all duration-300"
      />
      {value && (
        <button
          onClick={() => setValue("")}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[color:var(--text-faint)] hover:text-[color:var(--text)] transition-colors duration-200"
        >
          <FiX size={14} />
        </button>
      )}
    </div>
  );
}
