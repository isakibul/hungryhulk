"use client";

import React, { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import { IoLocationOutline, IoCallOutline, IoTimeOutline } from "react-icons/io5";
import SectionHeading from "../../components/SectionHeading";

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

export default function ContactPage(): React.JSX.Element {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill out all fields.");
      return;
    }
    toast.success("Message sent! We will get back to you shortly.");
    setName("");
    setEmail("");
    setMessage("");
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
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-2" htmlFor="contact-name">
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
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-2" htmlFor="contact-email">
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
              <label className="block text-xs font-bold uppercase tracking-wider text-gray mb-2" htmlFor="contact-message">
                Message or Table Request
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Let us know your preferred date, party size, or question..."
                className="w-full py-3 px-4 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
              />
            </div>
            <button
              type="submit"
              className="py-3.5 px-9 bg-espresso text-white font-semibold text-sm rounded-full shadow-md hover:bg-amber transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
