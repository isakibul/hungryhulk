"use client";

import React, { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  IoCalendarOutline,
  IoCheckmarkCircleOutline,
  IoLocationOutline,
  IoPeopleOutline,
  IoTimeOutline,
} from "react-icons/io5";
import SectionHeading from "../../components/SectionHeading";
import api from "../../lib/api";
import { RootState } from "../../store/store";

interface ConfirmedReservation {
  _id: string;
  name: string;
  date: string;
  time: string;
  guests: number;
}

const diningHighlights = [
  {
    icon: <IoTimeOutline />,
    title: "Dining Hours",
    line1: "Mon – Fri: 10:00 AM – 11:00 PM",
    line2: "Sat – Sun: 9:00 AM – 12:00 AM",
  },
  {
    icon: <IoPeopleOutline />,
    title: "Group & Private Dining",
    line1: "Tables available for 1 to 20 guests",
    line2: "Custom celebration setups on request",
  },
  {
    icon: <IoLocationOutline />,
    title: "Our Dining Room",
    line1: "42 Epicurean Avenue, Culinary District",
    line2: "Complimentary valet parking after 6 PM",
  },
];

export default function ReservePage(): React.JSX.Element {
  const authUser = useSelector((state: RootState) => state.auth.user);
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [guests, setGuests] = useState<number>(2);
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("19:00");
  const [notes, setNotes] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [confirmed, setConfirmed] = useState<ConfirmedReservation | null>(null);

  useEffect(() => {
    if (authUser) {
      setName((prev) => prev || authUser.name);
      setEmail((prev) => prev || authUser.email);
    }
  }, [authUser]);

  const handleReservationSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !date || !time) {
      toast.error("Please enter your name, email, date, and time.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await api.post<{
        message?: string;
        data: ConfirmedReservation;
      }>("/api/reservations", {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        guests,
        date,
        time,
        notes: notes.trim() || undefined,
      });

      setConfirmed(response.data.data);
      toast.success(
        response.data.message || "Table reserved! We look forward to hosting you."
      );
      setPhone("");
      setGuests(2);
      setDate("");
      setTime("19:00");
      setNotes("");
    } catch (error) {
      console.error("Error submitting reservation:", error);
      toast.error("Could not complete reservation. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-6xl mx-auto py-16 px-6">
      <div className="mb-12">
        <SectionHeading
          eyebrow="Table Reservations"
          title="Reserve Your Table Tonight"
          subtitle="Choose your preferred date, time, and party size for an unforgettable dining experience."
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          {diningHighlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 shadow-soft border border-black/5 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-yellow/20 text-amber flex items-center justify-center text-2xl shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-espresso">
                  {item.title}
                </h3>
                <p className="text-sm text-espresso/80 mt-1">{item.line1}</p>
                <p className="text-xs text-gray mt-0.5">{item.line2}</p>
              </div>
            </div>
          ))}

          <div className="bg-espresso text-white rounded-2xl p-6 shadow-soft">
            <p className="text-xs font-bold uppercase tracking-widest text-yellow mb-1">
              Have a Question?
            </p>
            <p className="text-sm text-white/80 mb-4">
              Need catering info or want to share feedback with our team?
            </p>
            <Link href="/contact" className="btn-accent py-2.5 px-5 text-xs">
              Send a Message
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl shadow-soft border border-black/5 p-8 md:p-10">
          {confirmed ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-2xl bg-yellow/20 text-amber flex items-center justify-center text-4xl mx-auto mb-5">
                <IoCheckmarkCircleOutline />
              </div>
              <h2 className="font-display text-3xl font-bold text-espresso mb-2">
                Reservation Received!
              </h2>
              <p className="text-sm text-gray mb-6">
                Thank you, <span className="font-semibold text-espresso">{confirmed.name}</span>. We have reserved a table for{" "}
                <span className="font-semibold text-espresso">{confirmed.guests} guests</span> on{" "}
                <span className="font-semibold text-espresso">{confirmed.date}</span> at{" "}
                <span className="font-semibold text-espresso">{confirmed.time}</span>.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmed(null)}
                  className="btn-secondary py-2.5 px-6"
                >
                  Book Another Table
                </button>
                <Link href="/menu" className="btn-primary py-2.5 px-6">
                  Explore Menu
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleReservationSubmit} className="space-y-5">
              <div className="flex items-center gap-2.5 pb-4 border-b border-black/5">
                <span className="w-9 h-9 rounded-xl bg-yellow/20 text-amber flex items-center justify-center text-lg">
                  <IoCalendarOutline />
                </span>
                <div>
                  <h2 className="font-display text-2xl font-bold text-espresso">
                    Book a Table
                  </h2>
                  <p className="text-xs text-gray">
                    Instant confirmation for parties up to 20 guests
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-xs font-bold uppercase tracking-wider text-gray mb-2"
                    htmlFor="res-name"
                  >
                    Full Name
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full py-3 px-4 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-bold uppercase tracking-wider text-gray mb-2"
                    htmlFor="res-email"
                  >
                    Email Address
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full py-3 px-4 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    className="block text-xs font-bold uppercase tracking-wider text-gray mb-2"
                    htmlFor="res-date"
                  >
                    Date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full py-3 px-4 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-bold uppercase tracking-wider text-gray mb-2"
                    htmlFor="res-time"
                  >
                    Time
                  </label>
                  <input
                    id="res-time"
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full py-3 px-4 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-bold uppercase tracking-wider text-gray mb-2"
                    htmlFor="res-guests"
                  >
                    Guests
                  </label>
                  <input
                    id="res-guests"
                    type="number"
                    min={1}
                    max={20}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value) || 1)}
                    className="w-full py-3 px-4 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
                  />
                </div>
              </div>

              <div>
                <label
                  className="block text-xs font-bold uppercase tracking-wider text-gray mb-2"
                  htmlFor="res-phone"
                >
                  Phone (Optional)
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full py-3 px-4 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
                />
              </div>

              <div>
                <label
                  className="block text-xs font-bold uppercase tracking-wider text-gray mb-2"
                  htmlFor="res-notes"
                >
                  Special Requests (Optional)
                </label>
                <textarea
                  id="res-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Dietary preferences, birthday setup, window seating..."
                  className="w-full py-3 px-4 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary py-3.5 px-9"
              >
                {submitting ? "Booking Table..." : "Confirm Reservation"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
