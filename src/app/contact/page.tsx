"use client";

import React, { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import { IoLocationOutline, IoCallOutline, IoTimeOutline } from "react-icons/io5";
import SectionHeading from "../../components/SectionHeading";
import api from "../../lib/api";

const contactDetails = [
  {
    icon: <IoLocationOutline />,
    title: "Visit Our Dining Room",
    line1: "42 Epicurean Avenue, Culinary District",
    line2: "Open for dine-in & takeaway",
  },
  {
    icon: <IoCallOutline />,
    title: "Reservations & Orders",
    line1: "+1 (555) 234-5678",
    line2: "hello@hungryhulk.kitchen",
  },
  {
    icon: <IoTimeOutline />,
    title: "Opening Hours",
    line1: "Mon – Fri: 10:00 AM – 11:00 PM",
    line2: "Sat – Sun: 9:00 AM – 12:00 AM",
  },
];

type ActiveTab = "message" | "reservation";

export default function ContactPage(): React.JSX.Element {
  const [activeTab, setActiveTab] = useState<ActiveTab>("message");
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [guests, setGuests] = useState<number>(2);
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("19:00");
  const [notes, setNotes] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleMessageSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill out all fields.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await api.post<{ message?: string }>("/api/contact", {
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });
      toast.success(
        response.data.message || "Message sent! We will get back to you shortly."
      );
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Error submitting contact message:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReservationSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !date || !time) {
      toast.error("Please enter your name, email, date, and time.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await api.post<{ message?: string }>("/api/reservations", {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        guests,
        date,
        time,
        notes: notes.trim() || undefined,
      });
      toast.success(
        response.data.message || "Table reserved! We look forward to hosting you."
      );
      setName("");
      setEmail("");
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
          eyebrow="Contact & Reservations"
          title="We’d Love to Hear From You"
          subtitle="Book a table for tonight, ask about catering, or share your feedback with our team."
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          {contactDetails.map((item, idx) => (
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
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl shadow-soft border border-black/5 p-8 md:p-10">
          <div className="inline-flex bg-cream p-1 rounded-full border border-black/5 mb-7">
            <button
              type="button"
              onClick={() => setActiveTab("message")}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition ${
                activeTab === "message"
                  ? "bg-espresso text-white shadow-sm"
                  : "text-gray hover:text-espresso"
              }`}
            >
              Send a Message
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("reservation")}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition ${
                activeTab === "reservation"
                  ? "bg-espresso text-white shadow-sm"
                  : "text-gray hover:text-espresso"
              }`}
            >
              Reserve a Table
            </button>
          </div>

          {activeTab === "message" ? (
            <form onSubmit={handleMessageSubmit} className="space-y-5">
              <div>
                <label
                  className="block text-xs font-bold uppercase tracking-wider text-gray mb-2"
                  htmlFor="contact-name"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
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
                  htmlFor="contact-email"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full py-3 px-4 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
                />
              </div>
              <div>
                <label
                  className="block text-xs font-bold uppercase tracking-wider text-gray mb-2"
                  htmlFor="contact-message"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your feedback, catering request, or question..."
                  className="w-full py-3 px-4 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="py-3.5 px-9 bg-espresso text-white font-semibold text-sm rounded-full shadow-md hover:bg-amber disabled:opacity-60 transition"
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleReservationSubmit} className="space-y-5">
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
                className="py-3.5 px-9 bg-espresso text-white font-semibold text-sm rounded-full shadow-md hover:bg-amber disabled:opacity-60 transition"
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
