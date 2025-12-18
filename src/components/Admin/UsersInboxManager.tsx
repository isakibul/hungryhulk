"use client";

import React, { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import api from "../../lib/api";
import {
  AdminContactMessage,
  AdminNewsletterSubscriber,
  AdminUser,
} from "./types";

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
  const [savingUser, setSavingUser] = useState<boolean>(false);
  const [newSubscriberEmail, setNewSubscriberEmail] = useState<string>("");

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
      setUserForm(emptyUserForm);
      setEditingUserId(null);
      await onRefresh();
    } catch (error) {
      console.error("Error saving user:", error);
      toast.error("Failed to save user.");
    } finally {
      setSavingUser(false);
    }
  };

  const handleEditUser = (u: AdminUser) => {
    setEditingUserId(u._id);
    setUserForm({
      name: u.name,
      email: u.email,
      password: "",
      role: u.role,
    });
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
    if (!newSubscriberEmail.trim()) return;
    try {
      await api.post("/api/newsletter", { email: newSubscriberEmail.trim() });
      toast.success("Subscriber added.");
      setNewSubscriberEmail("");
      await onRefresh();
    } catch (error) {
      console.error("Error adding subscriber:", error);
      toast.error("Could not add subscriber.");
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
      <form
        onSubmit={handleUserSubmit}
        className="bg-white rounded-2xl p-6 shadow-soft border border-black/5 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-espresso">
            {editingUserId ? "Edit User" : "Create User Account"}
          </h3>
          {editingUserId && (
            <button
              type="button"
              onClick={() => {
                setEditingUserId(null);
                setUserForm(emptyUserForm);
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
            placeholder="Full name"
            value={userForm.name}
            onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
          <input
            type="email"
            placeholder="Email address"
            value={userForm.email}
            onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
          {!editingUserId && (
            <input
              type="password"
              placeholder="Password (min 6 chars)"
              value={userForm.password}
              onChange={(e) =>
                setUserForm({ ...userForm, password: e.target.value })
              }
              className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
          )}
          <select
            value={userForm.role}
            onChange={(e) =>
              setUserForm({
                ...userForm,
                role: e.target.value as AdminUser["role"],
              })
            }
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          >
            <option value="CUSTOMER">CUSTOMER</option>
            <option value="ADMIN">ADMIN</option>
          </select>
        </div>

        <button type="submit" disabled={savingUser} className="btn-primary py-2.5 px-6">
          <FiPlus />
          {savingUser ? "Saving..." : editingUserId ? "Update User" : "Create User"}
        </button>
      </form>

      <div className="bg-white rounded-2xl shadow-soft border border-black/5 overflow-hidden">
        <div className="px-6 py-4 border-b border-black/5">
          <h3 className="font-display text-xl font-bold text-espresso">
            Registered Users ({users.length})
          </h3>
        </div>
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
                        onClick={() => handleEditUser(u)}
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
                    <p className="text-sm text-espresso/85 mt-1">{msg.message}</p>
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
          <h3 className="font-display text-xl font-bold text-espresso mb-4">
            Newsletter ({subscribers.length})
          </h3>
          <form onSubmit={handleAddSubscriber} className="flex gap-2 mb-4">
            <input
              type="email"
              value={newSubscriberEmail}
              onChange={(e) => setNewSubscriberEmail(e.target.value)}
              placeholder="Add subscriber email..."
              className="flex-1 py-2 px-3 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
            <button type="submit" className="btn-primary py-2 px-4 text-xs">
              Add
            </button>
          </form>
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
    </div>
  );
}
