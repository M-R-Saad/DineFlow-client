import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2, FiX, FiUpload } from "react-icons/fi";
import { MdCategory } from "react-icons/md";
import { motion } from "framer-motion";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { uploadImage } from "../../utils/uploadImage";

function CategoryModal({ category, onClose }) {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const isEdit = !!category;

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { name: category?.name || "", displayOrder: category?.displayOrder || 0 },
  });

  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(category?.imageURL || "");
  const [uploading, setUploading] = useState(false);

  const { mutate, isLoading } = useMutation({
    mutationFn: (data) =>
      isEdit
        ? axiosSecure.patch(`/categories/${category._id}`, data)
        : axiosSecure.post("/categories", data),
    onSuccess: () => {
      toast.success(isEdit ? "Category updated" : "Category created");
      queryClient.invalidateQueries(["categories"]);
      onClose();
    },
    onError: (err) => toast.error(err.response?.data?.message || "Failed"),
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const onSubmit = async (data) => {
    let imageURL = category?.imageURL || "";
    if (imageFile) {
      setUploading(true);
      try {
        imageURL = await uploadImage(imageFile);
      } catch {
        toast.error("Image upload failed");
        setUploading(false);
        return;
      }
      setUploading(false);
    }
    mutate({ ...data, imageURL });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="bg-[color:var(--surface)] rounded-2xl w-full max-w-md border border-[color:var(--border)] shadow-[var(--shadow-lg)] relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[color:var(--accent)] to-transparent opacity-40" />
        <div className="flex items-center justify-between px-5 py-4 border-b border-[color:var(--border)]">
          <h2 className="font-semibold text-[color:var(--text)]">{isEdit ? "Edit Category" : "Add Category"}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-[color:var(--text-faint)] hover:text-[color:var(--text)] hover:bg-[color:var(--surface-2)] transition-all duration-200"><FiX size={18} /></button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-[color:var(--text)] mb-1">Name</label>
            <input
              {...register("name", { required: "Name is required" })}
              className="w-full border border-[color:var(--border)] rounded-xl px-3 py-2 text-sm bg-[color:var(--surface)] text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]"
              placeholder="e.g. Main Course"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-[color:var(--text)] mb-1">Display Order</label>
            <input
              type="number"
              {...register("displayOrder")}
              className="w-full border border-[color:var(--border)] rounded-xl px-3 py-2 text-sm bg-[color:var(--surface)] text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[color:var(--text)] mb-1">Image</label>
            <label className="flex items-center gap-2 border border-dashed border-[color:var(--border)] rounded-xl px-4 py-3 cursor-pointer hover:border-[color:var(--accent)] transition">
              <FiUpload size={14} className="text-[color:var(--text-faint)]" />
              <span className="text-sm text-[color:var(--text-faint)]">
                {imageFile ? imageFile.name : "Click to upload image"}
              </span>
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </label>
            {preview && (
              <img src={preview} alt="preview" className="mt-2 h-20 w-20 object-cover rounded-xl border border-[color:var(--border)]" />
            )}
          </div>

          <div className="flex gap-2 pt-2">
            <button type="button" onClick={onClose} className="flex-1 border border-[color:var(--border)] text-[color:var(--text-muted)] py-2 rounded-xl text-sm bg-[color:var(--surface-2)] hover:bg-[color:var(--surface-3)] transition">
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading || uploading}
              className="flex-1 bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] disabled:opacity-60 text-slate-950 py-2 rounded-xl text-sm font-semibold transition"
            >
              {uploading ? "Uploading..." : isLoading ? "Saving..." : isEdit ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default function ManageCategories() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [modal, setModal] = useState(null); // null | "add" | category object

  const { data: categories, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: () => axiosSecure.get("/categories").then((r) => r.data.data),
  });

  const { mutate: deleteCategory } = useMutation({
    mutationFn: (id) => axiosSecure.delete(`/categories/${id}`),
    onSuccess: () => {
      toast.success("Category deleted");
      queryClient.invalidateQueries(["categories"]);
    },
    onError: () => toast.error("Delete failed"),
  });

  const handleDelete = (id) => {
    if (window.confirm("Delete this category?")) deleteCategory(id);
  };

  return (
    <>
      <Helmet><title>Categories — DineFlow Admin</title></Helmet>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between mb-6"
      >
        <h1 className="text-xl font-bold text-[color:var(--text)]">Categories</h1>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setModal("add")}
          className="flex items-center gap-1.5 bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] text-slate-950 text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-300 shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)] hover:-translate-y-0.5"
        >
          <FiPlus size={15} /> Add Category
        </motion.button>
      </motion.div>

      {isLoading ? (
        <div className="text-center py-20 text-[color:var(--text-faint)] text-sm">Loading...</div>
      ) : (
        <div className="bg-[color:var(--surface)] rounded-2xl border border-[color:var(--border)] shadow-[var(--shadow-xs)] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[color:var(--surface-2)] border-b border-[color:var(--border)]">
              <tr>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-wide">Category</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-wide">Slug</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-wide">Order</th>
                <th className="text-right px-5 py-3 text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[color:var(--border)]">
              {categories?.length === 0 ? (
                <tr><td colSpan={4} className="text-center py-10 text-[color:var(--text-faint)]">
                  <div className="w-12 h-12 rounded-full bg-[color:var(--surface-2)] flex items-center justify-center mx-auto mb-2">
                    <MdCategory size={20} className="opacity-30" />
                  </div>
                  No categories yet
                </td></tr>
              ) : (
                categories?.map((cat) => (
                  <tr key={cat._id} className="hover:bg-[color:var(--surface-2)] transition-colors duration-150">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        {cat.imageURL && (
                          <img src={cat.imageURL} alt={cat.name} className="w-9 h-9 rounded-xl object-cover flex-shrink-0 border border-[color:var(--border)]" />
                        )}
                        <span className="font-medium text-[color:var(--text)]">{cat.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-[color:var(--text-faint)]">{cat.slug}</td>
                    <td className="px-5 py-3 text-[color:var(--text-muted)]">{cat.displayOrder}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setModal(cat)}
                          className="p-1.5 text-[color:var(--text-faint)] hover:text-sky-500 hover:bg-sky-500/10 rounded-lg transition"
                        >
                          <FiEdit2 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(cat._id)}
                          className="p-1.5 text-[color:var(--text-faint)] hover:text-[color:var(--danger)] hover:bg-red-500/10 rounded-lg transition"
                        >
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <CategoryModal
          category={modal === "add" ? null : modal}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}
