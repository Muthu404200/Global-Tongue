"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Send } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Prevent multiple submissions
    if (status === "loading") return;

    // Env validation
    if (
      !process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ||
      !process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ||
      !process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
    ) {
      console.error("EmailJS environment variables missing");
      setStatus("error");
      return;
    }

    setStatus("loading");

    const form = e.currentTarget;

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        form,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setStatus("success");
          form.reset();
          setTimeout(() => setStatus("idle"), 5000);
        },
        (error) => {
          console.error("EmailJS Error:", error);
          setStatus("error");
          setTimeout(() => setStatus("idle"), 5000);
        }
      );
  };

  return (
    <div className="bg-white p-8 md:p-10 rounded-3xl border shadow-xl shadow-slate-200/50">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
      
      {status === "success" && (
        <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl border border-green-200">
          Message sent successfully! We will get back to you soon.
        </div>
      )}
      
      {status === "error" && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200">
          Oops! Something went wrong. Please try again.
        </div>
      )}

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="firstName" className="text-sm font-medium text-slate-700">First Name</label>
            <input
              type="text"
              id="firstName"
              name="first_name"
              required
              aria-label="First Name"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="John"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="lastName" className="text-sm font-medium text-slate-700">Last Name</label>
            <input
              type="text"
              id="lastName"
              name="last_name"
              required
              aria-label="Last Name"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="Doe"
            />
          </div>
        </div>
        
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-slate-700">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              aria-label="Email Address"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="john@example.com"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-medium text-slate-700">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              aria-label="Phone Number"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="+91 98765 43210"
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <label htmlFor="course" className="text-sm font-medium text-slate-700">Interested Course</label>
          <select
            id="course"
            name="course"
            required
            aria-label="Interested Course"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white"
          >
            <option value="">Select a Course</option>
            <option value="spoken">Spoken English</option>
            <option value="grammar">Grammar Masterclass</option>
            <option value="other">Other Inquiry</option>
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium text-slate-700">Message</label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            aria-label="Message"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
            placeholder="How can we help you?"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold text-white transition-all hover:bg-primary/90 hover:scale-[1.02] shadow-lg shadow-primary/20 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
        >
          {status === "loading" ? "Sending..." : "Send Message"}
          <Send className="h-5 w-5" />
        </button>
      </form>
    </div>
  );
}