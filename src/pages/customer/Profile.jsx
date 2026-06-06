import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiCamera, FiSave } from "react-icons/fi";
import { motion } from "framer-motion";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { uploadImage } from "../../utils/uploadImage";

export default function Profile() {
  const { user: firebaseUser, updateUserProfile } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: () => axiosSecure.get("/users/me").then((r) => r.data.data),
  });

  const { register, handleSubmit, formState: { errors } } = useForm({
    values: {
      name:    profile?.name    || "",
      phone:   profile?.phone   || "",
      address: profile?.address || "",
    },
  });

  const { mutate: updateProfile, isLoading: saving } = useMutation({
    mutationFn: (data) => axiosSecure.patch("/users/me", data),
    onSuccess: (res) => {
      toast.success("Profile updated");
      queryClient.invalidateQueries(["profile"]);
      updateUserProfile(res.data.data.name, res.data.data.photoURL || "");
    },
    onError: () => toast.error("Update failed"),
  });

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const onSubmit = async (data) => {
    let photoURL = profile?.photoURL || "";
    if (avatarFile) {
      setUploading(true);
      try {
        photoURL = await uploadImage(avatarFile);
      } catch {
        toast.error("Image upload failed");
        setUploading(false);
        return;
      }
      setUploading(false);
    }
    updateProfile({ ...data, photoURL });
  };

  const displayPhoto = avatarPreview || profile?.photoURL ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.name || "U")}&background=f97316&color=fff&size=96`;

  return (
    <>
      <Helmet><title>My Profile — DineFlow</title></Helmet>

      <div className="max-w-2xl mx-auto px-4 py-10">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-[color:var(--text)] mb-8"
        >
          My Profile
        </motion.h1>

        {isLoading ? (
          <div className="text-center py-20 text-[color:var(--text-faint)] text-sm">Loading...</div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            {/* Avatar */}
            <div className="flex items-center gap-5">
              <div className="relative group">
                <div className="w-20 h-20 rounded-full ring-2 ring-[color:var(--accent)] ring-offset-2 ring-offset-[color:var(--bg)] overflow-hidden transition-all duration-300 group-hover:ring-4 group-hover:ring-offset-3">
                  <img
                    src={displayPhoto}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <label className="absolute bottom-0 right-0 w-7 h-7 bg-[color:var(--accent)] rounded-full flex items-center justify-center cursor-pointer hover:bg-[color:var(--accent-strong)] transition-all duration-200 shadow-[var(--shadow-accent)] hover:scale-110">
                  <FiCamera size={13} className="text-white" />
                  <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
                </label>
              </div>
              <div>
                <p className="font-semibold text-[color:var(--text)]">{profile?.name}</p>
                <p className="text-sm text-[color:var(--text-faint)]">{profile?.email}</p>
                <span className={`inline-block mt-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full capitalize ${
                  profile?.role === "admin"
                    ? "bg-[color:var(--accent-soft)] text-[color:var(--accent)] border border-[color:var(--accent)]"
                    : profile?.role === "staff"
                      ? "bg-sky-500/15 text-sky-500 border border-sky-500/30"
                      : "bg-[color:var(--surface-2)] text-[color:var(--text-muted)] border border-[color:var(--border)]"
                }`}>
                  {profile?.role}
                </span>
              </div>
            </div>

            {/* Form fields */}
            <div className="bg-[color:var(--surface)] rounded-2xl border border-[color:var(--border)] shadow-[var(--shadow-xs)] p-6 space-y-4 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[color:var(--accent)] to-transparent opacity-30" />

              <div>
                <label className="block text-sm font-medium text-[color:var(--text)] mb-1.5">Full Name</label>
                <input
                  {...register("name", { required: "Name is required" })}
                  className="w-full border border-[color:var(--border)] rounded-xl px-3.5 py-2.5 text-sm bg-[color:var(--surface)] text-[color:var(--text)] focus:outline-none input-glow"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[color:var(--text)] mb-1.5">Email</label>
                <input
                  value={profile?.email || ""}
                  disabled
                  className="w-full border border-[color:var(--border)] rounded-xl px-3.5 py-2.5 text-sm bg-[color:var(--surface-2)] text-[color:var(--text-faint)] cursor-not-allowed"
                />
                <p className="text-xs text-[color:var(--text-faint)] mt-1">Email cannot be changed</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[color:var(--text)] mb-1.5">Phone Number</label>
                <input
                  {...register("phone")}
                  className="w-full border border-[color:var(--border)] rounded-xl px-3.5 py-2.5 text-sm bg-[color:var(--surface)] text-[color:var(--text)] focus:outline-none input-glow"
                  placeholder="01XXXXXXXXX"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[color:var(--text)] mb-1.5">Delivery Address</label>
                <textarea
                  {...register("address")}
                  rows={2}
                  className="w-full border border-[color:var(--border)] rounded-xl px-3.5 py-2.5 text-sm bg-[color:var(--surface)] text-[color:var(--text)] focus:outline-none input-glow resize-none"
                  placeholder="Your default delivery address"
                />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={saving || uploading}
              className="flex items-center gap-2 bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] disabled:opacity-60 text-slate-950 font-semibold px-6 py-2.5 rounded-xl transition-all duration-300 text-sm shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)]"
            >
              <FiSave size={15} />
              {uploading ? "Uploading photo..." : saving ? "Saving..." : "Save Changes"}
            </motion.button>
          </motion.form>
        )}
      </div>
    </>
  );
}
