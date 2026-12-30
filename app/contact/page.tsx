"use client";

import { useState } from "react";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import ThankYouModal from "@/components/thank-you-modal";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-[#f5f9ff] pt-[92px] pb-14">
      <section className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="inline-block mb-2 rounded-full bg-[#e8f2ff] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00418d]">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#042578] mb-3">
            Contact SkillKwiz
          </h1>
          <p className="max-w-xl mx-auto text-sm sm:text-base text-gray-600">
            Have questions about assessments, testing centers, or enterprise
            partnerships? Reach out to our team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="md:col-span-2 rounded-2xl bg-[#00418d] p-6 sm:p-8 text-white shadow-lg space-y-6">
            <h2 className="text-xl font-bold">Contact Information</h2>
            <div className="space-y-4 text-sm text-blue-100">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#f6c648] mt-0.5 flex-shrink-0" />
                <p>
                  5th Block, Jayanagar,
                  <br />
                  Bangalore 560041, India
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#f6c648] flex-shrink-0" />
                <a
                  href="mailto:info@skillkwiz.com"
                  className="hover:text-white hover:underline"
                >
                  info@skillkwiz.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#f6c648] flex-shrink-0" />
                <a
                  href="tel:+919740377330"
                  className="hover:text-white hover:underline"
                >
                  +91-9740377330
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="md:col-span-3 rounded-2xl bg-white p-6 sm:p-8 shadow-md space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Your name"
                  className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#00418d] focus:outline-none focus:ring-2 focus:ring-[#00418d]/20"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#00418d] focus:outline-none focus:ring-2 focus:ring-[#00418d]/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                placeholder="How can we help?"
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#00418d] focus:outline-none focus:ring-2 focus:ring-[#00418d]/20"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                placeholder="Tell us more about your needs..."
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#00418d] focus:outline-none focus:ring-2 focus:ring-[#00418d]/20"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f73e5d] px-7 py-3 text-sm font-semibold text-white hover:bg-[#e12e4c] transition-colors shadow"
            >
              <Send className="h-4 w-4" />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </section>

      <ThankYouModal
        open={open}
        title="Thank You for Reaching Out!"
        message="Your message has been received. Our team will get back to you within one business day."
        onClose={() => setOpen(false)}
      />
    </div>
  );
}
