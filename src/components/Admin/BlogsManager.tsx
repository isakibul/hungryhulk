"use client";

import React, { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import api, { extractApiError } from "../../lib/api";
import { isSafeImageUrl } from "../../lib/format";
import { BlogItem } from "../../types";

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
  const [saving, setSaving] = useState<boolean>(false);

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

      setForm(emptyBlog);
      setEditingId(null);
      await onRefresh();
    } catch (error) {
      console.error("Error saving blog:", error);
      toast.error(extractApiError(error, "Could not save blog article."));
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (blog: BlogItem) => {
    setEditingId(blog._id);
    setForm({
      title: blog.title || "",
      blogImageUrl: blog.blogImageUrl || "",
      subDescription: blog.subDescription || "",
      description1: blog.description1 || "",
      description2: blog.description2 || "",
      description3: blog.description3 || "",
    });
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
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-6 shadow-soft border border-black/5 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-espresso">
            {editingId ? "Edit Journal Article" : "Publish New Article"}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyBlog);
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
            placeholder="Article title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
          <input
            type="url"
            placeholder="Cover image URL (optional)"
            value={form.blogImageUrl}
            onChange={(e) => setForm({ ...form, blogImageUrl: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
        </div>

        <input
          type="text"
          placeholder="Short summary"
          value={form.subDescription}
          onChange={(e) => setForm({ ...form, subDescription: e.target.value })}
          className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
        />

        <textarea
          rows={3}
          placeholder="Paragraph 1 (required)"
          value={form.description1}
          onChange={(e) => setForm({ ...form, description1: e.target.value })}
          className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <textarea
            rows={2}
            placeholder="Paragraph 2 (optional)"
            value={form.description2}
            onChange={(e) => setForm({ ...form, description2: e.target.value })}
            className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
          <textarea
            rows={2}
            placeholder="Paragraph 3 (optional)"
            value={form.description3}
            onChange={(e) => setForm({ ...form, description3: e.target.value })}
            className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 py-2.5 px-6 rounded-full bg-espresso text-white text-sm font-semibold hover:bg-amber disabled:opacity-60 transition"
        >
          <FiPlus />
          {saving ? "Saving..." : editingId ? "Update Article" : "Publish Article"}
        </button>
      </form>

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
                onClick={() => handleEdit(blog)}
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
      </div>
    </div>
  );
}
