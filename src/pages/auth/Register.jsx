import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import useAuth from "../../hooks/useAuth";
import axiosPublic from "../../api/axiosPublic";

export default function Register() {
  const { register: firebaseRegister, updateUserProfile } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const result = await firebaseRegister(data.email, data.password);
      await updateUserProfile(data.name, "");

      const res = await axiosPublic.post("/auth/register", {
        name: data.name,
        email: data.email,
        password: data.password,
      });

      localStorage.setItem("token", res.data.token);
      toast.success("Account created successfully!");
      navigate("/");
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Registration failed"
      );
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-[color:var(--text)] mb-1">
        Create account
      </h2>
      <p className="text-[color:var(--text-muted)] text-sm mb-6">
        Join DineFlow to start ordering
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[color:var(--text)] mb-1.5">
            Full Name
          </label>
          <input
            {...register("name", { required: "Name is required" })}
            className="w-full border border-[color:var(--border)] rounded-xl px-3.5 py-2.5 text-sm bg-[color:var(--surface)] text-[color:var(--text)] placeholder:text-[color:var(--text-faint)] focus:outline-none input-glow"
            placeholder="Your name"
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[color:var(--text)] mb-1.5">
            Email
          </label>
          <input
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
            })}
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
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Min 6 characters" },
            })}
            className="w-full border border-[color:var(--border)] rounded-xl px-3.5 py-2.5 text-sm bg-[color:var(--surface)] text-[color:var(--text)] placeholder:text-[color:var(--text-faint)] focus:outline-none input-glow"
            placeholder="Min 6 characters"
          />
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[color:var(--text)] mb-1.5">
            Confirm Password
          </label>
          <input
            type="password"
            {...register("confirm", {
              required: "Please confirm password",
              validate: (v) =>
                v === watch("password") || "Passwords do not match",
            })}
            className="w-full border border-[color:var(--border)] rounded-xl px-3.5 py-2.5 text-sm bg-[color:var(--surface)] text-[color:var(--text)] placeholder:text-[color:var(--text-faint)] focus:outline-none input-glow"
            placeholder="Repeat password"
          />
          {errors.confirm && (
            <p className="text-red-500 text-xs mt-1">
              {errors.confirm.message}
            </p>
          )}
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] text-slate-950 font-semibold py-2.5 rounded-xl transition-all duration-300 shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)]"
        >
          Create Account
        </motion.button>
      </form>

      <p className="text-sm text-center text-[color:var(--text-muted)] mt-5">
        Already have an account?{" "}
        <Link
          to="/login"
          className="text-[color:var(--accent)] font-medium hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
