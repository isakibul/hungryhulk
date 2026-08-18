"use client";

import React, { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import api, { extractApiError } from "../../lib/api";
import {
  AdminContactMessage,
  AdminNewsletterSubscriber,
  AdminUser,
} from "./types";
import AdminModal from "./AdminModal";

interface UsersInboxManagerProps {
  users: AdminUser[];
  messages: AdminContactMessage[];
  subscribers: AdminNewsletterSubscriber[];
  currentUserId?: string;
  onRefresh: () => Promise<void>;
}

const emptyUserForm = {
  name: "",
  email: "",
  password: "",
  role: "CUSTOMER" as AdminUser["role"],
};

export default function UsersInboxManager({
  users,
  messages,
  subscribers,
  currentUserId,
  onRefresh,
}: UsersInboxManagerProps): React.JSX.Element {
  const [userForm, setUserForm] = useState(emptyUserForm);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [userModalOpen, setUserModalOpen] = useState<boolean>(false);
  const [savingUser, setSavingUser] = useState<boolean>(false);

  const [subModalOpen, setSubModalOpen] = useState<boolean>(false);
  const [newSubscriberEmail, setNewSubscriberEmail] = useState<string>("");
  const [savingSub, setSavingSub] = useState<boolean>(false);

  const openCreateUser = () => {
    setEditingUserId(null);
    setUserForm(emptyUserForm);
    setUserModalOpen(true);
  };

  const openEditUser = (u: AdminUser) => {
    setEditingUserId(u._id);
    setUserForm({
      name: u.name,
      email: u.email,
      password: "",
      role: u.role,
    });
    setUserModalOpen(true);
  };

  const closeUserModal = () => {
    setUserModalOpen(false);
    setEditingUserId(null);
    setUserForm(emptyUserForm);
  };

  const handleUserSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!userForm.name.trim() || !userForm.email.trim()) {
      toast.error("Name and email are required.");
      return;
    }
    if (!editingUserId && userForm.password.length < 6) {
      toast.error("Password (min 6 chars) is required for new users.");
      return;
    }

    setSavingUser(true);
    try {
      if (editingUserId) {
        await api.patch(`/api/admin/users/${editingUserId}`, {
          name: userForm.name.trim(),
          email: userForm.email.trim(),
          role: userForm.role,
        });
        toast.success("User updated.");
      } else {
        await api.post("/api/admin/users", {
          name: userForm.name.trim(),
          email: userForm.email.trim(),
          password: userForm.password,
          role: userForm.role,
        });
        toast.success("User created.");
      }
      closeUserModal();
      await onRefresh();
    } catch (error) {
      console.error("Error saving user:", error);
      toast.error(extractApiError(error, "Failed to save user."));
    } finally {
      setSavingUser(false);
    }
  };

  const handleDeleteUser = async (u: AdminUser) => {
    if (!window.confirm(`Delete user "${u.name}"?`)) return;
    try {
      await api.delete(`/api/admin/users/${u._id}`);
      toast.success("User deleted.");
      await onRefresh();
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("Could not delete user.");
    }
  };

  const handleDeleteMessage = async (id: string) => {
    try {
      await api.delete(`/api/contact/${id}`);
      toast.success("Message removed.");
      await onRefresh();
    } catch (error) {
      console.error("Error deleting message:", error);
      toast.error("Failed to delete message.");
    }
  };

  const handleAddSubscriber = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newSubscriberEmail.trim()) {
      toast.error("Please enter an email address.");
      return;
    }
    setSavingSub(true);
    try {
      await api.post("/api/newsletter", { email: newSubscriberEmail.trim() });
      toast.success("Subscriber added.");
      setNewSubscriberEmail("");
      setSubModalOpen(false);
      await onRefresh();
    } catch (error) {
      console.error("Error adding subscriber:", error);
      toast.error(extractApiError(error, "Could not add subscriber."));
    } finally {
      setSavingSub(false);
    }
  };

  const handleDeleteSubscriber = async (id: string) => {
    try {
      await api.delete(`/api/newsletter/${id}`);
      toast.success("Subscriber removed.");
      await onRefresh();
    } catch (error) {
      console.error("Error removing subscriber:", error);
      toast.error("Failed to remove subscriber.");
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-espresso">
              Registered Users ({users.length})
            </h2>
            <p className="text-xs text-gray">
              Create accounts, edit roles, or remove users.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreateUser}
            className="btn-primary py-2.5 px-5"
          >
            <FiPlus /> Create User
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-soft border border-black/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-cream text-xs uppercase tracking-wider text-gray">
                <tr>
                  <th className="py-3 px-5">Name</th>
                  <th className="py-3 px-5">Email</th>
                  <th className="py-3 px-5">Role</th>
                  <th className="py-3 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-cream/40">
                    <td className="py-3 px-5 font-semibold text-espresso">
                      {u.name}
                    </td>
                    <td className="py-3 px-5 text-gray">{u.email}</td>
                    <td className="py-3 px-5">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          u.role === "ADMIN"
                            ? "bg-espresso text-yellow"
                            : "bg-cream text-espresso"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditUser(u)}
                          className="p-2 rounded-lg bg-cream text-espresso hover:bg-yellow/30 transition"
                          title="Edit user"
                        >
                          <FiEdit2 />
                        </button>
                        <button
                          type="button"
                          disabled={u._id === currentUserId}
                          onClick={() => handleDeleteUser(u)}
                          className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 disabled:opacity-40 transition"
                          title="Delete user"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 shadow-soft border border-black/5">
          <h3 className="font-display text-xl font-bold text-espresso mb-4">
            Contact Inbox ({messages.length})
          </h3>
          {messages.length === 0 ? (
            <p className="text-sm text-gray">No messages yet.</p>
          ) : (
            <div className="space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg._id}
                  className="p-4 rounded-xl bg-cream/60 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-bold text-espresso">
                      {msg.name}{" "}
                      <span className="font-normal text-xs text-gray">
                        ({msg.email})
                      </span>
                    </p>
                    <p className="text-sm text-espresso/85 mt-1">
                      {msg.message}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteMessage(msg._id)}
                    className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition shrink-0"
                    title="Delete message"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl p-6 shadow-soft border border-black/5">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h3 className="font-display text-xl font-bold text-espresso">
              Newsletter ({subscribers.length})
            </h3>
            <button
              type="button"
              onClick={() => setSubModalOpen(true)}
              className="btn-secondary py-1.5 px-3.5 text-xs"
            >
              <FiPlus /> Add
            </button>
          </div>
          {subscribers.length === 0 ? (
            <p className="text-sm text-gray">No subscribers yet.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {subscribers.map((sub) => (
                <li
                  key={sub._id}
                  className="py-2 px-3 rounded-lg bg-cream/60 text-espresso flex items-center justify-between gap-2"
                >
                  <span className="truncate">{sub.email}</span>
                  <button
                    type="button"
                    onClick={() => handleDeleteSubscriber(sub._id)}
                    className="p-1.5 rounded-lg text-red-600 hover:bg-red-100 transition shrink-0"
                    title="Remove subscriber"
                  >
                    <FiTrash2 className="text-xs" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <AdminModal
        open={userModalOpen}
        title={editingUserId ? "Edit User Account" : "Create User Account"}
        subtitle="Manage account details and access roles."
        onClose={closeUserModal}
        maxWidthClass="max-w-md"
      >
        <form onSubmit={handleUserSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Jane Doe"
              value={userForm.name}
              onChange={(e) =>
                setUserForm({ ...userForm, name: e.target.value })
              }
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              placeholder="user@example.com"
              value={userForm.email}
              onChange={(e) =>
                setUserForm({ ...userForm, email: e.target.value })
              }
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
          </div>
          {!editingUserId && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Password
              </label>
              <input
                type="password"
                placeholder="At least 6 characters"
                value={userForm.password}
                onChange={(e) =>
                  setUserForm({ ...userForm, password: e.target.value })
                }
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
              Role
            </label>
            <select
              value={userForm.role}
              onChange={(e) =>
                setUserForm({
                  ...userForm,
                  role: e.target.value as AdminUser["role"],
                })
              }
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            >
              <option value="CUSTOMER">CUSTOMER</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={closeUserModal}
              className="btn-secondary py-2.5 px-5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingUser}
              className="btn-primary py-2.5 px-6"
            >
              {savingUser
                ? "Saving..."
                : editingUserId
                  ? "Update User"
                  : "Create User"}
            </button>
          </div>
        </form>
      </AdminModal>

      <AdminModal
        open={subModalOpen}
        title="Add Newsletter Subscriber"
        subtitle="Add an email address to the HungryHulk newsletter list."
        onClose={() => {
          setSubModalOpen(false);
          setNewSubscriberEmail("");
        }}
        maxWidthClass="max-w-sm"
      >
        <form onSubmit={handleAddSubscriber} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={newSubscriberEmail}
              onChange={(e) => setNewSubscriberEmail(e.target.value)}
              placeholder="subscriber@example.com"
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                setSubModalOpen(false);
                setNewSubscriberEmail("");
              }}
              className="btn-secondary py-2.5 px-5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingSub}
              className="btn-primary py-2.5 px-6"
            >
              {savingSub ? "Adding..." : "Add Subscriber"}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
