import { useEffect, useState } from "react";
import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { HelmetProvider } from "react-helmet-async";
import router from "./routes/AppRoutes";
import AuthProvider from "./context/AuthContext";
import CartProvider from "./context/CartContext";
import ThemeToggle from "./components/shared/ThemeToggle";

const queryClient = new QueryClient();

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("dineflow_theme") || "light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("dineflow_theme", theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <CartProvider>
            <RouterProvider router={router} />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                className: "custom-toast",
                style: {
                  background: "var(--surface)",
                  color: "var(--text)",
                  border: "1px solid var(--border)",
                  borderRadius: "16px",
                  padding: "14px 20px",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  boxShadow: "var(--shadow-lg)",
                  backdropFilter: "blur(12px)",
                },
                success: {
                  iconTheme: {
                    primary: "#16a34a",
                    secondary: "#ffffff",
                  },
                  style: {
                    borderLeft: "3px solid #16a34a",
                  },
                },
                error: {
                  iconTheme: {
                    primary: "#ef4444",
                    secondary: "#ffffff",
                  },
                  style: {
                    borderLeft: "3px solid #ef4444",
                  },
                },
              }}
              containerStyle={{
                top: 20,
                right: 20,
              }}
            />
            <ThemeToggle theme={theme} onToggle={handleToggleTheme} />
          </CartProvider>
        </AuthProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}
