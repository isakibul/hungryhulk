"use client";

import React from "react";
import { toast } from "react-toastify";
import { FiTrash2 } from "react-icons/fi";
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

export default function UsersInboxManager({
  users,
  messages,
  subscribers,
  currentUserId,
  onRefresh,
}: UsersInboxManagerProps): React.JSX.Element {
  const handleRoleToggle = async (user: AdminUser) => {
    const nextRole = user.role === "ADMIN" ? "CUSTOMER" : "ADMIN";
    try {
      await api.patch(`/api/admin/users/${user._id}/role`, { role: nextRole });
      toast.success(`${user.name} is now ${nextRole}.`);
      await onRefresh();
    } catch (error) {
      console.error("Error updating user role:", error);
      toast.error("Could not update user role.");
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

  return (
    <div className="space-y-8">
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
                <th className="py-3 px-5 text-right">Action</th>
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
                    <button
                      type="button"
                      disabled={u._id === currentUserId}
                      onClick={() => handleRoleToggle(u)}
                      className="text-xs font-semibold py-1.5 px-3.5 rounded-full bg-cream text-espresso hover:bg-yellow/30 disabled:opacity-40 transition"
                    >
                      {u.role === "ADMIN" ? "Make Customer" : "Make Admin"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 shadow-soft border border-black/5">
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

        <div className="lg:col-span-4 bg-white rounded-2xl p-6 shadow-soft border border-black/5">
          <h3 className="font-display text-xl font-bold text-espresso mb-4">
            Newsletter ({subscribers.length})
          </h3>
          {subscribers.length === 0 ? (
            <p className="text-sm text-gray">No subscribers yet.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {subscribers.map((sub) => (
                <li
                  key={sub._id}
                  className="py-2 px-3 rounded-lg bg-cream/60 text-espresso truncate"
                >
                  {sub.email}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
