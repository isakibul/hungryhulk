"use client";

import React, { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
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
  const [saving, setSaving] = useState<boolean>(false);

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

      setForm(emptyForm);
      setEditingId(null);
      await onRefresh();
    } catch (error) {
      console.error("Error saving reservation:", error);
      toast.error("Failed to save reservation.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (res: AdminReservation) => {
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
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-6 shadow-soft border border-black/5 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-espresso">
            {editingId ? "Edit Reservation" : "Add Walk-in / Phone Reservation"}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="text-xs font-semibold text-gray hover:text-espresso"
            >
              Cancel edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Guest name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
          <input
            type="email"
            placeholder="Guest email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
          <input
            type="tel"
            placeholder="Phone (optional)"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
          <input
            type="time"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
          <input
            type="number"
            min={1}
            max={20}
            value={form.guests}
            onChange={(e) =>
              setForm({ ...form, guests: Number(e.target.value) || 1 })
            }
            placeholder="Guests"
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          />
          <select
            value={form.status}
            onChange={(e) =>
              setForm({
                ...form,
                status: e.target.value as AdminReservation["status"],
              })
            }
            className="py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
          >
            {RESERVATION_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <input
          type="text"
          placeholder="Special notes (optional)"
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
        />

        <button type="submit" disabled={saving} className="btn-primary py-2.5 px-6">
          <FiPlus />
          {saving
            ? "Saving..."
            : editingId
              ? "Update Reservation"
              : "Create Reservation"}
        </button>
      </form>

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
                        onClick={() => handleEdit(res)}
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
    </div>
  );
}
