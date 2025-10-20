"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import api from "../../lib/api";
import SectionHeading from "../../components/SectionHeading";
import Spinner from "../../components/Spinner";

interface OrderItem {
  title: string;
  price: number;
  quantity: number;
}

interface OrderRecord {
  _id: string;
  deliveryAddress: string;
  items: OrderItem[];
  totalQuantity: number;
  totalPrice: number;
  status: "PENDING" | "PREPARING" | "DELIVERED" | "CANCELLED";
  createdAt: string;
}

const statusColors: Record<OrderRecord["status"], string> = {
  PENDING: "bg-yellow/20 text-amber",
  PREPARING: "bg-blue-100 text-blue-800",
  DELIVERED: "bg-emerald-100 text-emerald-800",
  CANCELLED: "bg-red-100 text-red-700",
};

export default function MyOrdersPage(): React.JSX.Element {
  const { user, hydrated } = useSelector((state: RootState) => state.auth);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!hydrated) return;
    if (!user) {
      setLoading(false);
      return;
    }

    api
      .get<{ data: OrderRecord[] }>("/api/orders/my")
      .then((res) => setOrders(res.data.data ?? []))
      .catch((err) => console.error("Error loading orders:", err))
      .finally(() => setLoading(false));
  }, [hydrated, user]);

  if (!hydrated || loading) {
    return (
      <div className="py-20">
        <Spinner />
      </div>
    );
  }

  if (!user) {
    return (
      <section className="max-w-lg mx-auto py-20 px-6 text-center">
        <div className="bg-white rounded-3xl shadow-soft border border-black/5 p-10">
          <h1 className="font-display text-3xl font-bold text-espresso mb-2">
            Sign in to view your orders
          </h1>
          <p className="text-sm text-gray mb-7">
            Track live kitchen status and review your past HungryHulk orders.
          </p>
          <Link
            href="/login"
            className="inline-block py-3 px-8 rounded-full bg-espresso text-white font-semibold text-sm hover:bg-amber transition"
          >
            Sign In
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-5xl mx-auto py-16 px-6 min-h-[65vh]">
      <div className="mb-10">
        <SectionHeading
          eyebrow="Order History"
          title="My Orders"
          subtitle={`Signed in as ${user.name} (${user.email})`}
        />
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-soft border border-black/5 p-12 text-center max-w-lg mx-auto">
          <h3 className="font-display text-2xl font-bold text-espresso mb-2">
            No orders yet
          </h3>
          <p className="text-sm text-gray mb-6">
            Explore our menu and place your first order today.
          </p>
          <Link
            href="/menu"
            className="inline-block py-3 px-8 rounded-full bg-espresso text-white font-semibold text-sm hover:bg-amber transition"
          >
            Browse Menu
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-2xl shadow-soft border border-black/5 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/5">
                <div>
                  <p className="text-xs text-gray">
                    Order{" "}
                    <span className="font-mono font-semibold text-espresso">
                      #{order._id.slice(-8).toUpperCase()}
                    </span>
                  </p>
                  <p className="text-xs text-gray mt-0.5">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      statusColors[order.status]
                    }`}
                  >
                    {order.status}
                  </span>
                  <span className="font-display text-xl font-bold text-espresso">
                    ${order.totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm">
                {order.items.map((item, idx) => (
                  <li key={idx} className="flex justify-between text-espresso/85">
                    <span>
                      {item.quantity}x {item.title}
                    </span>
                    <span className="font-semibold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-gray mt-4 pt-3 border-t border-black/5">
                Deliver to: <span className="text-espresso">{order.deliveryAddress}</span>
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
