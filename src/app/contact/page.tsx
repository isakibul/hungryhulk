"use client";

import React, { FormEvent, useState } from "react";
import { toast } from "react-toastify";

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
    <section className="bg-stone font-rubik py-16 px-6 md:px-20 lg:px-40 xl:px-72">
      <div className="bg-white rounded-2xl shadow-md p-8 md:p-12">
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-widest font-semibold text-amber mb-2">
            Reservations &amp; Inquiries
          </p>
          <h1 className="font-righteous text-3xl md:text-4xl font-bold">
            Get In Touch
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-semibold mb-1.5" htmlFor="contact-name">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full py-2.5 px-4 rounded-lg border border-gray/30 bg-stone/30 focus:outline-none focus:border-yellow"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" htmlFor="contact-email">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full py-2.5 px-4 rounded-lg border border-gray/30 bg-stone/30 focus:outline-none focus:border-yellow"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" htmlFor="contact-message">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your reservation or question..."
              className="w-full py-2.5 px-4 rounded-lg border border-gray/30 bg-stone/30 focus:outline-none focus:border-yellow"
            />
          </div>
          <button
            type="submit"
            className="py-3 px-8 mt-2 bg-yellow text-black font-semibold rounded-full shadow-sm hover:shadow-md transition self-start"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
