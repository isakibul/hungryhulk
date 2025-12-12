"use client";

import React, { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import api from "../../lib/api";
import { ReviewItem } from "../../types";

interface ReviewsManagerProps {
  reviews: ReviewItem[];
  onRefresh: () => Promise<void>;
}

const emptyForm = {
  name: "",
  review: "",
  clientImageUrl: "",
};

export default function ReviewsManager({
  reviews,
  onRefresh,
}: ReviewsManagerProps): React.JSX.Element {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.review.trim()) {
      toast.error("Guest name and review text are required.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        review: form.review.trim(),
        clientImageUrl:
          form.clientImageUrl.trim() ||
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      };

      if (editingId) {
        await api.patch(`/api/review/${editingId}`, payload);
        toast.success("Review updated.");
      } else {
        await api.post("/api/review", payload);
        toast.success("Guest review added.");
      }

      setForm(emptyForm);
      setEditingId(null);
      await onRefresh();
    } catch (error) {
      console.error("Error saving review:", error);
      toast.error("Failed to save review.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item: ReviewItem) => {
    if (!item._id) return;
    setEditingId(item._id);
    setForm({
      name: item.name || "",
      review: item.review || "",
      clientImageUrl: item.clientImageUrl || "",
    });
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete review by "${name}"?`)) return;
    try {
      await api.delete(`/api/review/${id}`);
      toast.success("Review deleted.");
      await onRefresh();
    } catch (error) {
      console.error("Error deleting review:", error);
      toast.error("Could not delete review.");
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
            {editingId ? "Edit Guest Review" : "Add Guest Review"}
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Guest name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
          <input
            type="url"
            placeholder="Avatar image URL (optional)"
            value={form.clientImageUrl}
            onChange={(e) =>
              setForm({ ...form, clientImageUrl: e.target.value })
            }
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
        </div>

        <textarea
          rows={3}
          placeholder="Guest testimonial..."
          value={form.review}
          onChange={(e) => setForm({ ...form, review: e.target.value })}
          className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
        />

        <button
          type="submit"
          disabled={saving}
          className="btn-primary py-2.5 px-6"
        >
          <FiPlus />
          {saving ? "Saving..." : editingId ? "Update Review" : "Add Review"}
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {reviews.map((item, idx) => (
          <div
            key={item._id || idx}
            className="bg-white rounded-2xl p-5 shadow-soft border border-black/5 flex flex-col justify-between gap-4"
          >
            <p className="text-sm text-espresso/85 leading-relaxed">
              &ldquo;{item.review}&rdquo;
            </p>
            <div className="flex items-center justify-between pt-3 border-t border-black/5">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={item.clientImageUrl}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover shrink-0"
                />
                <p className="font-display text-base font-bold text-espresso truncate">
                  {item.name}
                </p>
              </div>
              {item._id && (
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                    className="p-2 rounded-lg bg-cream text-espresso hover:bg-yellow/30 transition"
                    title="Edit review"
                  >
                    <FiEdit2 />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item._id!, item.name)}
                    className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                    title="Delete review"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {reviews.length === 0 && (
          <div className="col-span-full bg-white rounded-2xl p-8 text-center text-sm text-gray shadow-soft border border-black/5">
            No guest reviews found.
          </div>
        )}
      </div>
    </div>
  );
}
