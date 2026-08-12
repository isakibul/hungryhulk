"use client";

import React, { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import api, { extractApiError } from "../../lib/api";
import { isSafeImageUrl } from "../../lib/format";
import { MenuItem } from "../../types";
import AdminModal from "./AdminModal";

interface MenuManagerProps {
  menus: MenuItem[];
  onRefresh: () => Promise<void>;
}

const CATEGORIES = ["Turkish", "Italian", "Breakfast", "Lunch", "Dinner"];

const emptyForm = {
  title: "",
  category: "Turkish",
  price: "",
  ratings: "5",
  imageUrl: "",
  description: "",
};

export default function MenuManager({
  menus,
  onRefresh,
}: MenuManagerProps): React.JSX.Element {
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
      category: item.category || "Turkish",
      price: String(item.price ?? ""),
      ratings: String(item.ratings ?? "5"),
      imageUrl: item.imageUrl || "",
      description: item.description || "",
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
    if (!form.title.trim() || !form.price.trim()) {
      toast.error("Title and price are required.");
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
        category: form.category,
        price: form.price.trim(),
        ratings: form.ratings,
        imageUrl:
          form.imageUrl.trim() ||
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
        description: form.description.trim(),
      };

      if (editingId) {
        await api.patch(`/api/menu/${editingId}`, payload);
        toast.success("Dish updated.");
      } else {
        await api.post("/api/menu", payload);
        toast.success("Dish added to menu.");
      }

      closeModal();
      await onRefresh();
    } catch (error) {
      console.error("Error saving menu item:", error);
      toast.error(extractApiError(error, "Failed to save dish."));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete "${title}" from the menu?`)) return;
    try {
      await api.delete(`/api/menu/${id}`);
      toast.success("Dish removed.");
      await onRefresh();
    } catch (error) {
      console.error("Error deleting menu item:", error);
      toast.error("Could not delete dish.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-espresso">
            Menu Catalog ({menus.length})
          </h2>
          <p className="text-xs text-gray">
            Manage dishes, categories, pricing, and ratings.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="btn-primary py-2.5 px-5"
        >
          <FiPlus /> Add New Dish
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-soft border border-black/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-cream text-xs uppercase tracking-wider text-gray">
              <tr>
                <th className="py-3.5 px-5">Dish</th>
                <th className="py-3.5 px-5">Category</th>
                <th className="py-3.5 px-5">Price</th>
                <th className="py-3.5 px-5">Rating</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {menus.map((item) => (
                <tr key={item._id} className="hover:bg-cream/40">
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="w-11 h-11 rounded-lg object-cover shrink-0"
                      />
                      <div>
                        <p className="font-semibold text-espresso">
                          {item.title}
                        </p>
                        <p className="text-xs text-gray line-clamp-1 max-w-xs">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-5">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-cream text-espresso">
                      {item.category || "General"}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 font-semibold text-espresso">
                    ${item.price}
                  </td>
                  <td className="py-3.5 px-5">{item.ratings}.0 ★</td>
                  <td className="py-3.5 px-5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="p-2 rounded-lg bg-cream text-espresso hover:bg-yellow/30 transition"
                        title="Edit dish"
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item._id, item.title)}
                        className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                        title="Delete dish"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {menus.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray">
                    No dishes found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AdminModal
        open={modalOpen}
        title={editingId ? "Edit Dish" : "Add New Dish"}
        subtitle="Fill in the dish details below to update the live menu."
        onClose={closeModal}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Dish Title
              </label>
              <input
                type="text"
                placeholder="e.g. Istanbul Lamb Kebab"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Price ($)
              </label>
              <input
                type="text"
                placeholder="e.g. 16.50"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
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

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
              Description
            </label>
            <textarea
              rows={3}
              placeholder="Short appetizing description..."
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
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
