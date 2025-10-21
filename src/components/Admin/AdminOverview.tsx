"use client";

import React from "react";
import { AdminStatsData } from "./types";

interface AdminOverviewProps {
  stats: AdminStatsData | null;
}

export default function AdminOverview({
  stats,
}: AdminOverviewProps): React.JSX.Element {
  if (!stats) {
    return (
      <div className="bg-white rounded-2xl p-8 text-center text-sm text-gray shadow-soft border border-black/5">
        Loading dashboard metrics...
      </div>
    );
  }

  const { counts, recentOrders, recentReservations } = stats;

  const cards = [
    {
      label: "Total Revenue",
      value: `$${counts.totalRevenue.toFixed(2)}`,
      sub: `${counts.totalOrders} total orders`,
    },
    {
      label: "Pending Orders",
      value: String(counts.pendingOrders),
      sub: "Awaiting kitchen action",
    },
    {
      label: "Menu Dishes",
      value: String(counts.totalMenus),
      sub: "Active catalog items",
    },
    {
      label: "Reservations",
      value: String(counts.totalReservations),
      sub: "Table bookings",
    },
    {
      label: "Registered Users",
      value: String(counts.totalUsers),
      sub: `${counts.totalSubscribers} newsletter subscribers`,
    },
    {
      label: "Inbox & Blogs",
      value: `${counts.totalMessages} / ${counts.totalBlogs}`,
      sub: "Messages / Journal posts",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl p-6 shadow-soft border border-black/5"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-gray">
              {card.label}
            </p>
            <p className="font-display text-3xl font-bold text-espresso mt-2">
              {card.value}
            </p>
            <p className="text-xs text-gray mt-1">{card.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-black/5">
          <h3 className="font-display text-xl font-bold text-espresso mb-4">
            Recent Orders
          </h3>
          {recentOrders.length === 0 ? (
            <p className="text-sm text-gray">No orders recorded yet.</p>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div
                  key={order._id}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-cream/70"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-espresso truncate">
                      {order.customerName}
                    </p>
                    <p className="text-xs text-gray">
                      {order.totalQuantity} items &middot; {order.status}
                    </p>
                  </div>
                  <span className="font-display text-lg font-bold text-espresso shrink-0">
                    ${order.totalPrice.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-soft border border-black/5">
          <h3 className="font-display text-xl font-bold text-espresso mb-4">
            Recent Reservations
          </h3>
          {recentReservations.length === 0 ? (
            <p className="text-sm text-gray">No reservations yet.</p>
          ) : (
            <div className="space-y-3">
              {recentReservations.map((res) => (
                <div
                  key={res._id}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-cream/70"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-espresso truncate">
                      {res.name} ({res.guests} guests)
                    </p>
                    <p className="text-xs text-gray">
                      {res.date} at {res.time}
                    </p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-yellow/20 text-amber shrink-0">
                    {res.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
