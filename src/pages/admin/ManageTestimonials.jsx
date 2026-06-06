import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import toast from "react-hot-toast";
import { FiCheck, FiTrash2 } from "react-icons/fi";
import { MdRateReview } from "react-icons/md";
import { motion } from "framer-motion";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import StarRating from "../../components/shared/StarRating";
import { formatDate } from "../../utils/formatDate";

const TABS = ["pending", "approved"];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

export default function ManageTestimonials() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState("pending");

  const { data: testimonials, isLoading } = useQuery({
    queryKey: ["adminTestimonials"],
    queryFn: () => axiosSecure.get("/testimonials/all").then((r) => r.data.data),
  });

  const { mutate: approve } = useMutation({
    mutationFn: (id) => axiosSecure.patch(`/testimonials/${id}/approve`),
    onSuccess: () => {
      toast.success("Testimonial approved — will now show on homepage");
      queryClient.invalidateQueries(["adminTestimonials"]);
      queryClient.invalidateQueries(["testimonials"]);
    },
    onError: () => toast.error("Approval failed"),
  });

  const { mutate: remove } = useMutation({
    mutationFn: (id) => axiosSecure.delete(`/testimonials/${id}`),
    onSuccess: () => {
      toast.success("Testimonial deleted");
      queryClient.invalidateQueries(["adminTestimonials"]);
      queryClient.invalidateQueries(["testimonials"]);
    },
    onError: () => toast.error("Delete failed"),
  });

  const handleDelete = (id) => {
    if (window.confirm("Delete this testimonial?")) remove(id);
  };

  const filtered = testimonials?.filter((t) =>
    tab === "pending" ? !t.isApproved : t.isApproved
  );

  const pendingCount  = testimonials?.filter((t) => !t.isApproved).length  || 0;
  const approvedCount = testimonials?.filter((t) =>  t.isApproved).length || 0;

  return (
    <>
      <Helmet><title>Testimonials — DineFlow Admin</title></Helmet>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <h1 className="text-xl font-bold text-[color:var(--text)]">Testimonials</h1>
        <p className="text-sm text-[color:var(--text-faint)] mt-0.5">Review and approve customer testimonials</p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1.5 mb-6 bg-[color:var(--surface-2)] border border-[color:var(--border)] p-1 rounded-xl w-fit">
        {TABS.map((t) => {
          const count = t === "pending" ? pendingCount : approvedCount;
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`relative flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${
                tab === t
                  ? "bg-[color:var(--surface)] text-[color:var(--text)] shadow-[var(--shadow-sm)]"
                  : "text-[color:var(--text-muted)] hover:text-[color:var(--text)]"
              }`}
            >
              {t}
              <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-full transition-all duration-200 ${
                tab === t ? "bg-[color:var(--accent)] text-slate-950" : "bg-[color:var(--surface)] text-[color:var(--text-faint)] border border-[color:var(--border)]"
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {isLoading ? (
        <div className="text-center py-20 text-[color:var(--text-faint)] text-sm">Loading...</div>
      ) : filtered?.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-20 text-[color:var(--text-faint)]"
        >
          <div className="w-16 h-16 rounded-full bg-[color:var(--surface-2)] flex items-center justify-center mx-auto mb-3">
            <MdRateReview size={28} className="opacity-30" />
          </div>
          <p className="text-sm">
            {tab === "pending" ? "No pending testimonials" : "No approved testimonials yet"}
          </p>
        </motion.div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          key={tab}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {filtered.map((t) => (
            <motion.div
              key={t._id}
              variants={itemVariants}
              className="bg-[color:var(--surface)] rounded-2xl border border-[color:var(--border)] shadow-[var(--shadow-xs)] p-5 hover:border-[color:var(--border-glow)] hover:shadow-[var(--shadow-sm)] transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[color:var(--accent)] to-[color:var(--accent-strong)] flex items-center justify-center text-sm font-bold text-white flex-shrink-0 overflow-hidden shadow-[var(--shadow-xs)]">
                    {t.photoURL
                      ? <img src={t.photoURL} alt="" className="w-full h-full object-cover rounded-full" />
                      : t.name[0]?.toUpperCase()
                    }
                  </div>
                  <div>
                    <p className="font-semibold text-[color:var(--text)] text-sm">{t.name}</p>
                    {t.designation && (
                      <p className="text-xs text-[color:var(--text-faint)]">{t.designation}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {!t.isApproved && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => approve(t._id)}
                      title="Approve"
                      className="p-1.5 text-[color:var(--text-faint)] hover:text-emerald-500 hover:bg-emerald-500/10 rounded-lg transition-all duration-200"
                    >
                      <FiCheck size={15} />
                    </motion.button>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleDelete(t._id)}
                    title="Delete"
                    className="p-1.5 text-[color:var(--text-faint)] hover:text-[color:var(--danger)] hover:bg-red-500/10 rounded-lg transition-all duration-200"
                  >
                    <FiTrash2 size={14} />
                  </motion.button>
                </div>
              </div>

              <div className="mb-2">
                <StarRating mode="display" value={t.rating} size={13} />
              </div>

              <p className="text-sm text-[color:var(--text-muted)] italic leading-relaxed">"{t.message}"</p>

              <div className="flex items-center justify-between mt-4 pt-3 border-t border-[color:var(--border)]">
                <span className="text-xs text-[color:var(--text-faint)]">{formatDate(t.createdAt)}</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                  t.isApproved
                    ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                    : "bg-amber-500/15 text-amber-600 border border-amber-500/30"
                }`}>
                  {t.isApproved ? "Live on homepage" : "Pending review"}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </>
  );
}
