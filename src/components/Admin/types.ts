export interface AdminOrderItem {
  title: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

export interface AdminOrder {
  _id: string;
  customerName: string;
  customerEmail: string;
  deliveryAddress: string;
  items: AdminOrderItem[];
  totalQuantity: number;
  totalPrice: number;
  status: "PENDING" | "PREPARING" | "DELIVERED" | "CANCELLED";
  createdAt: string;
}

export interface AdminReservation {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  guests: number;
  date: string;
  time: string;
  notes?: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED";
  createdAt: string;
}

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: "CUSTOMER" | "ADMIN";
  createdAt: string;
}

export interface AdminContactMessage {
  _id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface AdminNewsletterSubscriber {
  _id: string;
  email: string;
  createdAt: string;
}

export interface AdminStatsData {
  counts: {
    totalMenus: number;
    totalOrders: number;
    pendingOrders: number;
    totalReservations: number;
    totalBlogs: number;
    totalUsers: number;
    totalMessages: number;
    totalSubscribers: number;
    totalRevenue: number;
  };
  recentOrders: AdminOrder[];
  recentReservations: AdminReservation[];
}
