import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2, FiX, FiUpload, FiSearch } from "react-icons/fi";
import { HiOutlineFire } from "react-icons/hi";
import { MdOutlineLocalDining } from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { uploadImage } from "../../utils/uploadImage";
import { formatCurrency } from "../../utils/formatCurrency";
import axiosPublic from "../../api/axiosPublic";

function MenuItemModal({ item, categories, onClose }) {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const isEdit = !!item;

  const { register, handleSubmit, formState: { errors }, watch } = useForm({
    defaultValues: {
      name: item?.name || "",
      description: item?.description || "",
      price: item?.price || "",
      discountedPrice: item?.discountedPrice || "",
      category: item?.category?._id || item?.category || "",
      ingredients: item?.ingredients?.join(", ") || "",
      preparationTime: item?.preparationTime || 15,
      isVegetarian: item?.isVegetarian || false,
      isSpicy: item?.isSpicy || false,
      isFeatured: item?.isFeatured || false,
      isAvailable: item?.isAvailable ?? true,
    },
  });

  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(item?.imageURL || "");
  const [uploading, setUploading] = useState(false);

  const { mutate, isLoading } = useMutation({
    mutationFn: (data) =>
      isEdit
        ? axiosSecure.patch(`/menu/${item._id}`, data)
        : axiosSecure.post("/menu", data),
    onSuccess: () => {
      toast.success(isEdit ? "Item updated" : "Item created");
      queryClient.invalidateQueries(["adminMenu"]);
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
    if (!preview && !imageFile) return toast.error("Please upload an image");
    let imageURL = item?.imageURL || "";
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

    const ingredients = data.ingredients
      ? data.ingredients.split(",").map((i) => i.trim()).filter(Boolean)
      : [];

    mutate({
      ...data,
      imageURL,
      ingredients,
      price: Number(data.price),
      discountedPrice: data.discountedPrice ? Number(data.discountedPrice) : null,
      preparationTime: Number(data.preparationTime),
    });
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
        className="bg-[color:var(--surface)] rounded-2xl w-full max-w-xl border border-[color:var(--border)] shadow-[var(--shadow-lg)] max-h-[90vh] overflow-y-auto relative"
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[color:var(--accent)] to-transparent opacity-40" />
        <div className="flex items-center justify-between px-5 py-4 border-b border-[color:var(--border)] sticky top-0 bg-[color:var(--surface)] z-10">
          <h2 className="font-semibold text-[color:var(--text)]">{isEdit ? "Edit Menu Item" : "Add Menu Item"}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-[color:var(--text-faint)] hover:text-[color:var(--text)] hover:bg-[color:var(--surface-2)] transition-all duration-200"><FiX size={18} /></button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
          {/* Image upload */}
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
              <img src={preview} alt="preview" className="mt-2 h-24 w-24 object-cover rounded-xl border border-[color:var(--border)]" />
            )}
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-[color:var(--text)] mb-1">Name</label>
            <input
              {...register("name", { required: "Name is required" })}
              className="w-full border border-[color:var(--border)] rounded-xl px-3 py-2 text-sm bg-[color:var(--surface)] text-[color:var(--text)] focus:outline-none input-glow"
              placeholder="Dish name"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-[color:var(--text)] mb-1">Description</label>
            <textarea
              {...register("description", { required: "Description is required" })}
              rows={2}
              className="w-full border border-[color:var(--border)] rounded-xl px-3 py-2 text-sm bg-[color:var(--surface)] text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] resize-none"
              placeholder="Describe the dish..."
            />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
          </div>

          {/* Price row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-[color:var(--text)] mb-1">Price (৳)</label>
              <input
                type="number"
                {...register("price", { required: "Price is required", min: 1 })}
                className="w-full border border-[color:var(--border)] rounded-xl px-3 py-2 text-sm bg-[color:var(--surface)] text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]"
                placeholder="300"
              />
              {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-[color:var(--text)] mb-1">Discounted Price (৳)</label>
              <input
                type="number"
                {...register("discountedPrice")}
                className="w-full border border-[color:var(--border)] rounded-xl px-3 py-2 text-sm bg-[color:var(--surface)] text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]"
                placeholder="Optional"
              />
            </div>
          </div>

          {/* Category + prep time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-[color:var(--text)] mb-1">Category</label>
              <select
                {...register("category", { required: "Category is required" })}
                className="w-full border border-[color:var(--border)] rounded-xl px-3 py-2 text-sm bg-[color:var(--surface)] text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]"
              >
                <option value="">Select category</option>
                {categories?.map((c) => (
                  <option key={c._id} value={c._id}>{c.name}</option>
                ))}
              </select>
              {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-[color:var(--text)] mb-1">Prep Time (min)</label>
              <input
                type="number"
                {...register("preparationTime")}
                className="w-full border border-[color:var(--border)] rounded-xl px-3 py-2 text-sm bg-[color:var(--surface)] text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]"
              />
            </div>
          </div>

          {/* Ingredients */}
          <div>
            <label className="block text-sm font-medium text-[color:var(--text)] mb-1">
              Ingredients <span className="text-[color:var(--text-faint)] font-normal text-xs">(comma separated)</span>
            </label>
            <input
              {...register("ingredients")}
              className="w-full border border-[color:var(--border)] rounded-xl px-3 py-2 text-sm bg-[color:var(--surface)] text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]"
              placeholder="chicken, rice, spices"
            />
          </div>

          {/* Toggles */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { name: "isVegetarian", label: "Vegetarian" },
              { name: "isSpicy", label: "Spicy" },
              { name: "isFeatured", label: "Featured" },
              { name: "isAvailable", label: "Available" },
            ].map(({ name, label }) => (
              <label key={name} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" {...register(name)} className="accent-[color:var(--accent)] w-4 h-4" />
                <span className="text-sm text-[color:var(--text)]">{label}</span>
              </label>
            ))}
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

export default function ManageMenu() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const { data: menuData, isLoading } = useQuery({
    queryKey: ["adminMenu", search, page],
    queryFn: () =>
      axiosSecure.get("/menu", { params: { search, page, limit: 10 } }).then((r) => r.data),
  });

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: () => axiosPublic.get("/categories").then((r) => r.data.data),
  });

  const { mutate: deleteItem } = useMutation({
    mutationFn: (id) => axiosSecure.delete(`/menu/${id}`),
    onSuccess: () => {
      toast.success("Item removed from menu");
      queryClient.invalidateQueries(["adminMenu"]);
    },
    onError: () => toast.error("Delete failed"),
  });

  const handleDelete = (id) => {
    if (window.confirm("Remove this item from the menu?")) deleteItem(id);
  };

  return (
    <>
      <Helmet><title>Menu Items — DineFlow Admin</title></Helmet>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between mb-6"
      >
        <h1 className="text-xl font-bold text-[color:var(--text)]">Menu Items</h1>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setModal("add")}
          className="flex items-center gap-1.5 bg-[color:var(--accent)] hover:bg-[color:var(--accent-strong)] text-slate-950 text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-300 shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)] hover:-translate-y-0.5"
        >
          <FiPlus size={15} /> Add Item
        </motion.button>
      </motion.div>

      {/* Search */}
      <div className="mb-4 relative max-w-xs">
        <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[color:var(--text-faint)]" size={14} />
        <input
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          placeholder="Search menu items..."
          className="pl-9 pr-3 py-2 border border-[color:var(--border)] rounded-xl text-sm bg-[color:var(--surface)] text-[color:var(--text)] placeholder:text-[color:var(--text-faint)] focus:outline-none input-glow w-full"
        />
      </div>

      {isLoading ? (
        <div className="text-center py-20 text-[color:var(--text-faint)] text-sm">Loading...</div>
      ) : (
        <div className="bg-[color:var(--surface)] rounded-2xl border border-[color:var(--border)] shadow-[var(--shadow-xs)] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[color:var(--surface-2)] border-b border-[color:var(--border)]">
              <tr>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-wide">Item</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-wide hidden md:table-cell">Category</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-wide">Price</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-wide hidden lg:table-cell">Flags</th>
                <th className="text-right px-5 py-3 text-xs font-semibold text-[color:var(--text-faint)] uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[color:var(--border)]">
              {menuData?.data?.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-10 text-[color:var(--text-faint)]">No items found</td></tr>
              ) : (
                menuData?.data?.map((item) => (
                  <tr key={item._id} className="hover:bg-[color:var(--surface-2)] transition-colors duration-150">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <img src={item.imageURL} alt={item.name} className="w-10 h-10 rounded-xl object-cover flex-shrink-0 border border-[color:var(--border)]" />
                        <span className="font-medium text-[color:var(--text)] line-clamp-1">{item.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-[color:var(--text-muted)] hidden md:table-cell">{item.category?.name}</td>
                    <td className="px-5 py-3 text-[color:var(--text)] font-medium">
                      {formatCurrency(item.discountedPrice || item.price)}
                      {item.discountedPrice && (
                        <span className="text-[color:var(--text-faint)] text-xs line-through ml-1">{formatCurrency(item.price)}</span>
                      )}
                    </td>
                    <td className="px-5 py-3 hidden lg:table-cell">
                      <div className="flex items-center gap-1">
                        {item.isSpicy && <HiOutlineFire className="text-[color:var(--accent)]" size={14} title="Spicy" />}
                        {item.isVegetarian && <MdOutlineLocalDining className="text-green-500" size={14} title="Vegetarian" />}
                        {item.isFeatured && <span className="text-yellow-500 text-xs font-medium">★ Featured</span>}
                        {!item.isAvailable && <span className="text-[color:var(--danger)] text-xs">Hidden</span>}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setModal(item)}
                          className="p-1.5 text-[color:var(--text-faint)] hover:text-sky-500 hover:bg-sky-500/10 rounded-lg transition"
                        >
                          <FiEdit2 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(item._id)}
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

          {/* Pagination */}
          {menuData?.pagination?.pages > 1 && (
            <div className="flex justify-center gap-2 px-5 py-4 border-t border-[color:var(--border)]">
              {Array.from({ length: menuData.pagination.pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 rounded-full text-sm font-medium transition ${
                    p === page
                      ? "bg-[color:var(--accent)] text-slate-950 shadow-[var(--shadow-xs)]"
                      : "bg-[color:var(--surface-2)] text-[color:var(--text-muted)] hover:bg-[color:var(--surface-3)]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {modal && (
        <MenuItemModal
          item={modal === "add" ? null : modal}
          categories={categories}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}
