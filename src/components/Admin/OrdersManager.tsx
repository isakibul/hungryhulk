"use client";

import React, { FormEvent, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import api, { extractApiError } from "../../lib/api";
import { AdminOrder } from "./types";
import AdminModal from "./AdminModal";

interface OrdersManagerProps {
  orders: AdminOrder[];
  onRefresh: () => Promise<void>;
}

const ORDER_STATUSES: AdminOrder["status"][] = [
  "PENDING",
  "PREPARING",
  "DELIVERED",
  "CANCELLED",
];

export default function OrdersManager({
  orders,
  onRefresh,
}: OrdersManagerProps): React.JSX.Element {
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [editingOrder, setEditingOrder] = useState<AdminOrder | null>(null);
  const [editForm, setEditForm] = useState({
    customerName: "",
    customerEmail: "",
    deliveryAddress: "",
    status: "PENDING" as AdminOrder["status"],
  });
  const [saving, setSaving] = useState<boolean>(false);

  const filteredOrders = useMemo(
    () =>
      statusFilter === "ALL"
        ? orders
        : orders.filter((o) => o.status === statusFilter),
    [orders, statusFilter]
  );

  const handleStatusChange = async (
    id: string,
    status: AdminOrder["status"]
  ) => {
    try {
      await api.patch(`/api/orders/${id}/status`, { status });
      toast.success(`Order updated to ${status}.`);
      await onRefresh();
    } catch (error) {
      console.error("Error updating order status:", error);
      toast.error("Failed to update order status.");
    }
  };

  const startEdit = (order: AdminOrder) => {
    setEditingOrder(order);
    setEditForm({
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      deliveryAddress: order.deliveryAddress,
      status: order.status,
    });
  };

  const handleSaveEdit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingOrder) return;
    setSaving(true);
    try {
      await api.patch(`/api/orders/${editingOrder._id}`, editForm);
      toast.success("Order details updated.");
      setEditingOrder(null);
      await onRefresh();
    } catch (error) {
      console.error("Error updating order:", error);
      toast.error(extractApiError(error, "Could not update order."));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this order permanently?")) return;
    try {
      await api.delete(`/api/orders/${id}`);
      toast.success("Order deleted.");
      await onRefresh();
    } catch (error) {
      console.error("Error deleting order:", error);
      toast.error("Failed to delete order.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-espresso">
            Customer Orders ({filteredOrders.length})
          </h2>
          <p className="text-xs text-gray">
            Filter by kitchen status, edit delivery details, or manage orders.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {["ALL", ...ORDER_STATUSES].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                statusFilter === st
                  ? "bg-espresso text-white"
                  : "bg-white text-espresso/70 border border-black/10 hover:text-espresso"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center text-sm text-gray shadow-soft border border-black/5">
          No orders matching this filter.
        </div>
      ) : (
        filteredOrders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-2xl p-6 shadow-soft border border-black/5"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-black/5">
              <div>
                <p className="font-display text-lg font-bold text-espresso">
                  {order.customerName}{" "}
                  <span className="font-mono text-xs font-normal text-gray">
                    #{order._id.slice(-8).toUpperCase()}
                  </span>
                </p>
                <p className="text-xs text-gray mt-0.5">
                  {order.customerEmail} &middot;{" "}
                  {new Date(order.createdAt).toLocaleString()}
                </p>
                <p className="text-xs text-espresso/80 mt-1">
                  Delivery: {order.deliveryAddress}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <select
                  value={order.status}
                  onChange={(e) =>
                    handleStatusChange(
                      order._id,
                      e.target.value as AdminOrder["status"]
                    )
                  }
                  className="py-2 px-3 rounded-xl border border-black/10 bg-cream text-xs font-bold text-espresso focus:outline-none focus:border-yellow"
                >
                  {ORDER_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <span className="font-display text-2xl font-bold text-espresso mx-1">
                  ${order.totalPrice.toFixed(2)}
                </span>
                <button
                  type="button"
                  onClick={() => startEdit(order)}
                  className="p-2 rounded-lg bg-cream text-espresso hover:bg-yellow/30 transition"
                  title="Edit order"
                >
                  <FiEdit2 />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(order._id)}
                  className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                  title="Delete order"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>

            <ul className="mt-3 space-y-1.5 text-sm">
              {order.items.map((item, idx) => (
                <li key={idx} className="flex justify-between text-espresso/80">
                  <span>
                    {item.quantity}x {item.title}
                  </span>
                  <span className="font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))
      )}

      <AdminModal
        open={Boolean(editingOrder)}
        title={
          editingOrder
            ? `Edit Order #${editingOrder._id.slice(-8).toUpperCase()}`
            : "Edit Order"
        }
        subtitle="Update customer contact info, delivery address, or kitchen status."
        onClose={() => setEditingOrder(null)}
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Customer Name
              </label>
              <input
                type="text"
                value={editForm.customerName}
                onChange={(e) =>
                  setEditForm({ ...editForm, customerName: e.target.value })
                }
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Customer Email
              </label>
              <input
                type="email"
                value={editForm.customerEmail}
                onChange={(e) =>
                  setEditForm({ ...editForm, customerEmail: e.target.value })
                }
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
              Status
            </label>
            <select
              value={editForm.status}
              onChange={(e) =>
                setEditForm({
                  ...editForm,
                  status: e.target.value as AdminOrder["status"],
                })
              }
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            >
              {ORDER_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
              Delivery Address
            </label>
            <textarea
              rows={2}
              value={editForm.deliveryAddress}
              onChange={(e) =>
                setEditForm({ ...editForm, deliveryAddress: e.target.value })
              }
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setEditingOrder(null)}
              className="btn-secondary py-2.5 px-5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-primary py-2.5 px-6"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
