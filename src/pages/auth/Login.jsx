import { useForm } from "react-hook-form";
import { Link, useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { motion } from "framer-motion";
import useAuth from "../../hooks/useAuth";
import axiosPublic from "../../api/axiosPublic";

export default function Login() {
  const { login: firebaseLogin, googleLogin } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const onSubmit = async (data) => {
    try {
      await firebaseLogin(data.email, data.password);
      const res = await axiosPublic.post("/auth/login", {
        email: data.email,
        password: data.password,
      });
      localStorage.setItem("token", res.data.token);
      toast.success("Welcome back!");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  const handleGoogle = async () => {
    try {
      const result = await googleLogin();
      const { displayName, email, photoURL } = result.user;
      const res = await axiosPublic.post("/auth/firebase", {
        name: displayName,
        email,
        photoURL,
        authProvider: "google",
      });
      localStorage.setItem("token", res.data.token);
      toast.success("Welcome!");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error("Google login failed");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-[color:var(--text)] mb-1">
        Welcome back
      </h2>
      <p className="text-[color:var(--text-muted)] text-sm mb-6">
        Sign in to your DineFlow account
      </p>

      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={handleGoogle}
        className="w-full flex items-center justify-center gap-2.5 border border-[color:var(--border)] rounded-xl py-2.5 text-sm font-medium bg-[color:var(--surface)] text-[color:var(--text)] hover:bg-[color:var(--surface-2)] hover:border-[color:var(--border-glow)] transition-all duration-200 mb-5 shadow-[var(--shadow-xs)]"
      >
        <FcGoogle size={18} /> Continue with Google
      </motion.button>

      <div className="flex items-center gap-3 mb-5">
        <hr className="flex-1 border-[color:var(--border)]" />
        <span className="text-xs text-[color:var(--text-faint)] uppercase tracking-wider">
          or
        </span>
        <hr className="flex-1 border-[color:var(--border)]" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[color:var(--text)] mb-1.5">
            Email
          </label>
          <input
            {...register("email", { required: "Email is required" })}
            className="w-full border border-[color:var(--border)] rounded-xl px-3.5 py-2.5 text-sm bg-[color:var(--surface)] text-[color:var(--text)] placeholder:text-[color:var(--text-faint)] focus:outline-none input-glow"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[color:var(--text)] mb-1.5">
            Password
          </label>
          <input
            type="password"
            {...register("password", { required: "Password is required" })}
            className="w-full border border-[color:var(--border)] rounded-xl px-3.5 py-2.5 text-sm bg-[color:var(--surface)] text-[color:var(--text)] placeholder:text-[color:var(--text-faint)] focus:outline-none input-glow"
            placeholder="Your password"
          />
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] text-slate-950 font-semibold py-2.5 rounded-xl transition-all duration-300 shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)]"
        >
          Sign In
        </motion.button>
      </form>

      <p className="text-sm text-center text-[color:var(--text-muted)] mt-5">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="text-[color:var(--accent)] font-medium hover:underline"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
