"use client";

import React from "react";
import { toast } from "react-toastify";
import api from "../../lib/api";
import { AdminOrder } from "./types";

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

  return (
    <div className="space-y-4">
      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center text-sm text-gray shadow-soft border border-black/5">
          No customer orders yet.
        </div>
      ) : (
        orders.map((order) => (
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

              <div className="flex items-center gap-3">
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
                <span className="font-display text-2xl font-bold text-espresso">
                  ${order.totalPrice.toFixed(2)}
                </span>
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
    </div>
  );
}
