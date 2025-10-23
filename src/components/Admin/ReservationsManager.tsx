"use client";

import React from "react";
import { toast } from "react-toastify";
import { FiTrash2 } from "react-icons/fi";
import api from "../../lib/api";
import { AdminReservation } from "./types";

interface ReservationsManagerProps {
  reservations: AdminReservation[];
  onRefresh: () => Promise<void>;
}

const RESERVATION_STATUSES: AdminReservation["status"][] = [
  "PENDING",
  "CONFIRMED",
  "CANCELLED",
];

export default function ReservationsManager({
  reservations,
  onRefresh,
}: ReservationsManagerProps): React.JSX.Element {
  const handleStatusChange = async (
    id: string,
    status: AdminReservation["status"]
  ) => {
    try {
      await api.patch(`/api/reservations/${id}/status`, { status });
      toast.success(`Reservation marked ${status}.`);
      await onRefresh();
    } catch (error) {
      console.error("Error updating reservation:", error);
      toast.error("Failed to update reservation.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this reservation?")) return;
    try {
      await api.delete(`/api/reservations/${id}`);
      toast.success("Reservation deleted.");
      await onRefresh();
    } catch (error) {
      console.error("Error deleting reservation:", error);
      toast.error("Could not delete reservation.");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-soft border border-black/5 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream text-xs uppercase tracking-wider text-gray">
            <tr>
              <th className="py-3.5 px-5">Guest</th>
              <th className="py-3.5 px-5">Schedule</th>
              <th className="py-3.5 px-5">Party</th>
              <th className="py-3.5 px-5">Notes</th>
              <th className="py-3.5 px-5">Status</th>
              <th className="py-3.5 px-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {reservations.map((res) => (
              <tr key={res._id} className="hover:bg-cream/40">
                <td className="py-3.5 px-5">
                  <p className="font-semibold text-espresso">{res.name}</p>
                  <p className="text-xs text-gray">
                    {res.email}
                    {res.phone ? ` · ${res.phone}` : ""}
                  </p>
                </td>
                <td className="py-3.5 px-5 text-espresso font-medium">
                  {res.date} at {res.time}
                </td>
                <td className="py-3.5 px-5">{res.guests} guests</td>
                <td className="py-3.5 px-5 text-xs text-gray max-w-xs">
                  {res.notes || "—"}
                </td>
                <td className="py-3.5 px-5">
                  <select
                    value={res.status}
                    onChange={(e) =>
                      handleStatusChange(
                        res._id,
                        e.target.value as AdminReservation["status"]
                      )
                    }
                    className="py-1.5 px-2.5 rounded-lg border border-black/10 bg-cream text-xs font-bold text-espresso focus:outline-none focus:border-yellow"
                  >
                    {RESERVATION_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-3.5 px-5 text-right">
                  <button
                    type="button"
                    onClick={() => handleDelete(res._id)}
                    className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                    title="Delete reservation"
                  >
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
            {reservations.length === 0 && (
              <tr>
                <td colSpan={6} className="py-8 text-center text-gray">
                  No reservations found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
