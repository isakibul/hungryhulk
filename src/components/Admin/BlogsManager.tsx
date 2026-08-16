"use client";

import React, { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import api, { extractApiError } from "../../lib/api";
import { isSafeImageUrl } from "../../lib/format";
import { BlogItem } from "../../types";
import AdminModal from "./AdminModal";

interface BlogsManagerProps {
  blogs: BlogItem[];
  onRefresh: () => Promise<void>;
}

const emptyBlog = {
  title: "",
  blogImageUrl: "",
  subDescription: "",
  description1: "",
  description2: "",
  description3: "",
};

export default function BlogsManager({
  blogs,
  onRefresh,
}: BlogsManagerProps): React.JSX.Element {
  const [form, setForm] = useState(emptyBlog);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyBlog);
    setModalOpen(true);
  };

  const openEditModal = (blog: BlogItem) => {
    setEditingId(blog._id);
    setForm({
      title: blog.title || "",
      blogImageUrl: blog.blogImageUrl || "",
      subDescription: blog.subDescription || "",
      description1: blog.description1 || "",
      description2: blog.description2 || "",
      description3: blog.description3 || "",
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm(emptyBlog);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !form.title.trim() ||
      !form.subDescription.trim() ||
      !form.description1.trim()
    ) {
      toast.error("Title, summary, and first paragraph are required.");
      return;
    }

    if (form.blogImageUrl.trim() && !isSafeImageUrl(form.blogImageUrl)) {
      toast.error("Please enter a valid http(s) or relative cover image URL.");
      return;
    }

    setSaving(true);
    try {
      const image =
        form.blogImageUrl.trim() ||
        "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=80";

      const payload = {
        title: form.title.trim(),
        blogImageUrl: image,
        innerCoverURL: image,
        subDescription: form.subDescription.trim(),
        description1: form.description1.trim(),
        description2: form.description2.trim() || form.description1.trim(),
        description3: form.description3.trim() || form.subDescription.trim(),
      };

      if (editingId) {
        await api.patch(`/api/blog/${editingId}`, payload);
        toast.success("Blog article updated.");
      } else {
        await api.post("/api/blog", payload);
        toast.success("Blog article published.");
      }

      closeModal();
      await onRefresh();
    } catch (error) {
      console.error("Error saving blog:", error);
      toast.error(extractApiError(error, "Could not save blog article."));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete article "${title}"?`)) return;
    try {
      await api.delete(`/api/blog/${id}`);
      toast.success("Blog article deleted.");
      await onRefresh();
    } catch (error) {
      console.error("Error deleting blog:", error);
      toast.error("Failed to delete article.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-espresso">
            Culinary Journal ({blogs.length})
          </h2>
          <p className="text-xs text-gray">
            Publish, edit, or remove stories from the HungryHulk blog.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="btn-primary py-2.5 px-5"
        >
          <FiPlus /> Publish Article
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {blogs.map((blog) => (
          <div
            key={blog._id}
            className="bg-white rounded-2xl p-5 shadow-soft border border-black/5 flex gap-4 items-start justify-between"
          >
            <div className="flex gap-4 min-w-0">
              <img
                src={blog.blogImageUrl}
                alt={blog.title}
                loading="lazy"
                decoding="async"
                className="w-20 h-20 rounded-xl object-cover shrink-0"
              />
              <div className="min-w-0">
                <h4 className="font-display text-lg font-bold text-espresso line-clamp-1">
                  {blog.title}
                </h4>
                <p className="text-xs text-gray mt-1 line-clamp-2">
                  {blog.subDescription}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => openEditModal(blog)}
                className="p-2 rounded-lg bg-cream text-espresso hover:bg-yellow/30 transition"
                title="Edit article"
              >
                <FiEdit2 />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(blog._id, blog.title)}
                className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                title="Delete article"
              >
                <FiTrash2 />
              </button>
            </div>
          </div>
        ))}
        {blogs.length === 0 && (
          <div className="col-span-full bg-white rounded-2xl p-8 text-center text-sm text-gray shadow-soft border border-black/5">
            No journal articles found.
          </div>
        )}
      </div>

      <AdminModal
        open={modalOpen}
        title={editingId ? "Edit Journal Article" : "Publish New Article"}
        subtitle="Write or update a story for the HungryHulk Journal."
        onClose={closeModal}
        maxWidthClass="max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Article Title
              </label>
              <input
                type="text"
                placeholder="Article title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Cover Image URL
              </label>
              <input
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={form.blogImageUrl}
                onChange={(e) =>
                  setForm({ ...form, blogImageUrl: e.target.value })
                }
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
              Short Summary
            </label>
            <input
              type="text"
              placeholder="A brief hook for the article card..."
              value={form.subDescription}
              onChange={(e) =>
                setForm({ ...form, subDescription: e.target.value })
              }
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
              Paragraph 1 (Required)
            </label>
            <textarea
              rows={3}
              placeholder="Opening paragraph..."
              value={form.description1}
              onChange={(e) =>
                setForm({ ...form, description1: e.target.value })
              }
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Paragraph 2 (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="Second paragraph..."
                value={form.description2}
                onChange={(e) =>
                  setForm({ ...form, description2: e.target.value })
                }
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Paragraph 3 (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="Closing paragraph..."
                value={form.description3}
                onChange={(e) =>
                  setForm({ ...form, description3: e.target.value })
                }
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              />
            </div>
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
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Article"
                  : "Publish Article"}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
