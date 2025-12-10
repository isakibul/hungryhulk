"use client";

import React, { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import api from "../../lib/api";
import { MenuItem } from "../../types";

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
  const [saving, setSaving] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error("Dish title is required.");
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

      setForm(emptyForm);
      setEditingId(null);
      await onRefresh();
    } catch (error) {
      console.error("Error saving popular dish:", error);
      toast.error("Failed to save popular dish.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item: MenuItem) => {
    setEditingId(item._id);
    setForm({
      title: item.title || "",
      ratings: String(item.ratings ?? "5"),
      imageUrl: item.imageUrl || "",
    });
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
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-6 shadow-soft border border-black/5 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-espresso">
            {editingId ? "Edit Popular Dish" : "Add Popular Dish"}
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Dish title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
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
          <input
            type="url"
            placeholder="Image URL (optional)"
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="btn-primary py-2.5 px-6"
        >
          <FiPlus />
          {saving
            ? "Saving..."
            : editingId
              ? "Update Popular Dish"
              : "Add Popular Dish"}
        </button>
      </form>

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
                onClick={() => handleEdit(item)}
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
    </div>
  );
}
