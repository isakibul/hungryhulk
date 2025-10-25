"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { FiRefreshCw, FiShield } from "react-icons/fi";
import { RootState } from "../../store/store";
import api from "../../lib/api";
import { BlogItem, MenuItem } from "../../types";
import Spinner from "../../components/Spinner";
import AdminOverview from "../../components/Admin/AdminOverview";
import MenuManager from "../../components/Admin/MenuManager";
import OrdersManager from "../../components/Admin/OrdersManager";
import ReservationsManager from "../../components/Admin/ReservationsManager";
import BlogsManager from "../../components/Admin/BlogsManager";
import UsersInboxManager from "../../components/Admin/UsersInboxManager";
import {
  AdminContactMessage,
  AdminNewsletterSubscriber,
  AdminOrder,
  AdminReservation,
  AdminStatsData,
  AdminUser,
} from "../../components/Admin/types";

type AdminTab =
  | "overview"
  | "menu"
  | "orders"
  | "reservations"
  | "blogs"
  | "users";

const TABS: { id: AdminTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "menu", label: "Menu Catalog" },
  { id: "orders", label: "Orders" },
  { id: "reservations", label: "Reservations" },
  { id: "blogs", label: "Blogs" },
  { id: "users", label: "Users & Inbox" },
];

export default function AdminDashboardPage(): React.JSX.Element {
  const { user, hydrated } = useSelector((state: RootState) => state.auth);
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [loading, setLoading] = useState<boolean>(true);
  const [stats, setStats] = useState<AdminStatsData | null>(null);
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [reservations, setReservations] = useState<AdminReservation[]>([]);
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [messages, setMessages] = useState<AdminContactMessage[]>([]);
  const [subscribers, setSubscribers] = useState<AdminNewsletterSubscriber[]>([]);

  const fetchAllAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const [
        statsRes,
        menuRes,
        ordersRes,
        reservationsRes,
        blogsRes,
        usersRes,
        messagesRes,
        subscribersRes,
      ] = await Promise.all([
        api.get<{ data: AdminStatsData }>("/api/admin/stats"),
        api.get<{ data: MenuItem[] }>("/api/menu"),
        api.get<{ data: AdminOrder[] }>("/api/orders"),
        api.get<{ data: AdminReservation[] }>("/api/reservations"),
        api.get<{ data: BlogItem[] }>("/api/blog"),
        api.get<{ data: AdminUser[] }>("/api/admin/users"),
        api.get<{ data: AdminContactMessage[] }>("/api/contact"),
        api.get<{ data: AdminNewsletterSubscriber[] }>("/api/newsletter"),
      ]);

      setStats(statsRes.data.data ?? null);
      setMenus(menuRes.data.data ?? []);
      setOrders(ordersRes.data.data ?? []);
      setReservations(reservationsRes.data.data ?? []);
      setBlogs(blogsRes.data.data ?? []);
      setUsers(usersRes.data.data ?? []);
      setMessages(messagesRes.data.data ?? []);
      setSubscribers(subscribersRes.data.data ?? []);
    } catch (error) {
      console.error("Error loading admin data:", error);
      toast.error("Failed to load admin dashboard data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (hydrated && user?.role === "ADMIN") {
      void fetchAllAdminData();
    } else if (hydrated) {
      setLoading(false);
    }
  }, [hydrated, user, fetchAllAdminData]);

  if (!hydrated || (user?.role === "ADMIN" && loading && !stats)) {
    return (
      <div className="py-20">
        <Spinner />
      </div>
    );
  }

  if (!user || user.role !== "ADMIN") {
    return (
      <section className="max-w-lg mx-auto py-20 px-6 text-center">
        <div className="bg-white rounded-3xl shadow-soft border border-black/5 p-10">
          <div className="w-14 h-14 rounded-2xl bg-yellow/20 text-amber flex items-center justify-center text-2xl mx-auto mb-5">
            <FiShield />
          </div>
          <h1 className="font-display text-3xl font-bold text-espresso mb-2">
            Admin Access Required
          </h1>
          <p className="text-sm text-gray mb-7">
            Please sign in with an administrator account to access the HungryHulk
            management dashboard.
          </p>
          <Link
            href="/login"
            className="inline-block py-3 px-8 rounded-full bg-espresso text-white font-semibold text-sm hover:bg-amber transition"
          >
            Go to Sign In
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto py-12 px-6 min-h-[75vh]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber bg-yellow/15 px-3.5 py-1 rounded-full mb-2">
            <FiShield /> Admin Console
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-espresso">
            Kitchen Management Dashboard
          </h1>
        </div>
        <button
          type="button"
          onClick={() => void fetchAllAdminData()}
          className="inline-flex items-center gap-2 self-start sm:self-auto py-2.5 px-5 rounded-full bg-white border border-black/10 text-sm font-semibold text-espresso hover:border-yellow transition shadow-sm"
        >
          <FiRefreshCw className={loading ? "animate-spin" : ""} /> Refresh Data
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-2xl shadow-soft border border-black/5">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
              activeTab === tab.id
                ? "bg-espresso text-white shadow-sm"
                : "text-gray hover:text-espresso hover:bg-cream"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "overview" && <AdminOverview stats={stats} />}
      {activeTab === "menu" && (
        <MenuManager menus={menus} onRefresh={fetchAllAdminData} />
      )}
      {activeTab === "orders" && (
        <OrdersManager orders={orders} onRefresh={fetchAllAdminData} />
      )}
      {activeTab === "reservations" && (
        <ReservationsManager
          reservations={reservations}
          onRefresh={fetchAllAdminData}
        />
      )}
      {activeTab === "blogs" && (
        <BlogsManager blogs={blogs} onRefresh={fetchAllAdminData} />
      )}
      {activeTab === "users" && (
        <UsersInboxManager
          users={users}
          messages={messages}
          subscribers={subscribers}
          currentUserId={user.id}
          onRefresh={fetchAllAdminData}
        />
      )}
    </section>
  );
}
