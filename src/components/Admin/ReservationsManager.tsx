"use client";

import React, { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import api, { extractApiError } from "../../lib/api";
import { AdminReservation } from "./types";
import AdminModal from "./AdminModal";

interface ReservationsManagerProps {
  reservations: AdminReservation[];
  onRefresh: () => Promise<void>;
}

const RESERVATION_STATUSES: AdminReservation["status"][] = [
  "PENDING",
  "CONFIRMED",
  "CANCELLED",
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  guests: 2,
  date: "",
  time: "19:00",
  notes: "",
  status: "CONFIRMED" as AdminReservation["status"],
};

export default function ReservationsManager({
  reservations,
  onRefresh,
}: ReservationsManagerProps): React.JSX.Element {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (res: AdminReservation) => {
    setEditingId(res._id);
    setForm({
      name: res.name,
      email: res.email,
      phone: res.phone || "",
      guests: res.guests,
      date: res.date,
      time: res.time,
      notes: res.notes || "",
      status: res.status,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.date || !form.time) {
      toast.error("Name, email, date, and time are required.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        guests: Number(form.guests) || 2,
        date: form.date,
        time: form.time,
        notes: form.notes.trim() || undefined,
        status: form.status,
      };

      if (editingId) {
        await api.patch(`/api/reservations/${editingId}`, payload);
        toast.success("Reservation updated.");
      } else {
        await api.post("/api/reservations", payload);
        toast.success("Reservation created.");
      }

      closeModal();
      await onRefresh();
    } catch (error) {
      console.error("Error saving reservation:", error);
      toast.error(extractApiError(error, "Failed to save reservation."));
    } finally {
      setSaving(false);
    }
  };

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
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-espresso">
            Table Reservations ({reservations.length})
          </h2>
          <p className="text-xs text-gray">
            Book walk-in tables, confirm bookings, or update guest schedules.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="btn-primary py-2.5 px-5"
        >
          <FiPlus /> New Reservation
        </button>
      </div>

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
                <th className="py-3.5 px-5 text-right">Actions</th>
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
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(res)}
                        className="p-2 rounded-lg bg-cream text-espresso hover:bg-yellow/30 transition"
                        title="Edit reservation"
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(res._id)}
                        className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                        title="Delete reservation"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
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

      <AdminModal
        open={modalOpen}
        title={editingId ? "Edit Reservation" : "New Reservation"}
        subtitle="Create or update a guest table reservation."
        onClose={closeModal}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Guest Name
              </label>
              <input
                type="text"
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Guest Email
              </label>
              <input
                type="email"
                placeholder="guest@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Date
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Time
              </label>
              <input
                type="time"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Guests
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={form.guests}
                onChange={(e) =>
                  setForm({ ...form, guests: Number(e.target.value) || 1 })
                }
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Phone
              </label>
              <input
                type="tel"
                placeholder="Optional"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status: e.target.value as AdminReservation["status"],
                  })
                }
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              >
                {RESERVATION_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5">
              Special Notes
            </label>
            <textarea
              rows={2}
              placeholder="Window seating, birthday setup, allergies..."
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={closeModal}
              className="btn-secondary py-2.5 px-5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-primary py-2.5 px-6"
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Reservation"
                  : "Create Reservation"}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
