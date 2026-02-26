"use client";

import React, { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import api, { extractApiError } from "../../lib/api";
import { isSafeImageUrl } from "../../lib/format";
import { MenuItem } from "../../types";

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
  const [saving, setSaving] = useState<boolean>(false);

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

      setForm(emptyForm);
      setEditingId(null);
      await onRefresh();
    } catch (error) {
      console.error("Error saving menu item:", error);
      toast.error(extractApiError(error, "Failed to save dish."));
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item: MenuItem) => {
    setEditingId(item._id);
    setForm({
      title: item.title || "",
      category: item.category || "Turkish",
      price: String(item.price ?? ""),
      ratings: String(item.ratings ?? "5"),
      imageUrl: item.imageUrl || "",
      description: item.description || "",
    });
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
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-6 shadow-soft border border-black/5 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-espresso">
            {editingId ? "Edit Dish" : "Add New Dish"}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="text-xs font-semibold text-gray hover:text-espresso"
            >
              Cancel edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Dish title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Price (e.g. 16.50)"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
          <select
            value={form.ratings}
            onChange={(e) => setForm({ ...form, ratings: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          >
            {["5", "4", "3", "2", "1"].map((r) => (
              <option key={r} value={r}>
                {r} Stars
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="url"
            placeholder="Image URL (optional)"
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
          <input
            type="text"
            placeholder="Short description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 py-2.5 px-6 rounded-full bg-espresso text-white text-sm font-semibold hover:bg-amber disabled:opacity-60 transition"
        >
          <FiPlus />
          {saving ? "Saving..." : editingId ? "Update Dish" : "Add Dish"}
        </button>
      </form>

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
                        className="w-11 h-11 rounded-lg object-cover shrink-0"
                      />
                      <div>
                        <p className="font-semibold text-espresso">{item.title}</p>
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
                        onClick={() => handleEdit(item)}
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
    </div>
  );
}
