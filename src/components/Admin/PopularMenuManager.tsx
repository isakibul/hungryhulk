"use client";

import React, { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import api, { extractApiError } from "../../lib/api";
import { isSafeImageUrl } from "../../lib/format";
import { MenuItem } from "../../types";
import AdminModal from "./AdminModal";

interface PopularMenuManagerProps {
  items: MenuItem[];
  onRefresh: () => Promise<void>;
}

const emptyForm = {
  title: "",
  ratings: "5",
  imageUrl: "",
};

export default function PopularMenuManager({
  items,
  onRefresh,
}: PopularMenuManagerProps): React.JSX.Element {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (item: MenuItem) => {
    setEditingId(item._id);
    setForm({
      title: item.title || "",
      ratings: String(item.ratings ?? "5"),
      imageUrl: item.imageUrl || "",
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error("Dish title is required.");
      return;
    }
    if (form.imageUrl.trim() && !isSafeImageUrl(form.imageUrl)) {
      toast.error("Please enter a valid http(s) or relative image URL.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        ratings: form.ratings,
        imageUrl:
          form.imageUrl.trim() ||
          "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
      };

      if (editingId) {
        await api.patch(`/api/popularmenu/${editingId}`, payload);
        toast.success("Popular dish updated.");
      } else {
        await api.post("/api/popularmenu", payload);
        toast.success("Popular dish added.");
      }

      closeModal();
      await onRefresh();
    } catch (error) {
      console.error("Error saving popular dish:", error);
      toast.error(extractApiError(error, "Failed to save popular dish."));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Remove "${title}" from Popular Dishes?`)) return;
    try {
      await api.delete(`/api/popularmenu/${id}`);
      toast.success("Popular dish deleted.");
      await onRefresh();
    } catch (error) {
      console.error("Error deleting popular dish:", error);
      toast.error("Could not delete popular dish.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-espresso">
            Popular Dishes ({items.length})
          </h2>
          <p className="text-xs text-gray">
            Curate the featured dishes displayed on the home page carousel.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="btn-primary py-2.5 px-5"
        >
          <FiPlus /> Add Popular Dish
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-2xl p-4 shadow-soft border border-black/5 flex flex-col justify-between"
          >
            <div>
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="w-full h-36 object-cover rounded-xl mb-3"
              />
              <h4 className="font-display text-lg font-bold text-espresso truncate">
                {item.title}
              </h4>
              <p className="text-xs font-semibold text-amber mt-1">
                {item.ratings}.0 ★
              </p>
            </div>
            <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-black/5">
              <button
                type="button"
                onClick={() => openEditModal(item)}
                className="p-2 rounded-lg bg-cream text-espresso hover:bg-yellow/30 transition"
                title="Edit"
              >
                <FiEdit2 />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item._id, item.title)}
                className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                title="Delete"
              >
                <FiTrash2 />
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="col-span-full bg-white rounded-2xl p-8 text-center text-sm text-gray shadow-soft border border-black/5">
            No popular dishes found.
          </div>
        )}
      </div>

      <AdminModal
        open={modalOpen}
        title={editingId ? "Edit Popular Dish" : "Add Popular Dish"}
        subtitle="Add or update a featured dish in the homepage carousel."
        onClose={closeModal}
        maxWidthClass="max-w-md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
              Dish Title
            </label>
            <input
              type="text"
              placeholder="e.g. Seared Atlantic Salmon"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
              Rating
            </label>
            <select
              value={form.ratings}
              onChange={(e) => setForm({ ...form, ratings: e.target.value })}
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            >
              {["5", "4", "3", "2", "1"].map((r) => (
                <option key={r} value={r}>
                  {r} Stars
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
              Image URL (Optional)
            </label>
            <input
              type="url"
              placeholder="https://images.unsplash.com/..."
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={closeModal}
              className="btn-secondary py-2.5 px-5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-primary py-2.5 px-6"
            >
              {saving ? "Saving..." : editingId ? "Update Dish" : "Add Dish"}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
