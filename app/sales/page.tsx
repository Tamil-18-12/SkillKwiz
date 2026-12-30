"use client";

import { useState } from "react";
import { Check, Download } from "lucide-react";
import ThankYouModal from "@/components/thank-you-modal";

const PLANS = [
  {
    name: "Pay-As-You-Go",
    price: "$40",
    unit: "/ assessment",
    features: [
      "Biometric ID authentication",
      "Standard skill library access",
      "Instant verified PDF report",
    ],
  },
  {
    name: "Growth",
    price: "$32",
    unit: "/ assessment (25+ pack)",
    features: [
      "Everything in Pay-As-You-Go",
      "Priority testing center slots",
      "Team dashboard & analytics",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    unit: "annual plan",
    features: [
      "Unlimited or high-volume testing",
      "Custom skill libraries & ATS sync",
      "Dedicated account manager",
    ],
  },
];

export default function SalesPage() {
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [volume, setVolume] = useState("25–100 / year");
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(true);
    setCompany("");
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-[#f5f9ff] pt-[92px] pb-14">
      <section className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="inline-block mb-2 rounded-full bg-[#e8f2ff] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00418d]">
            Sales &amp; Pricing
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#042578] mb-3">
            Flexible Plans for Every Hiring Team
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-gray-600 mb-4">
            Scale authenticated skill assessments seamlessly from startups to
            global enterprises.
          </p>
          <a
            href="/downloads/skillkwiz-pricing-guide.pdf"
            download="skillkwiz-pricing-guide.pdf"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066cc] hover:underline"
          >
            <Download className="h-4 w-4" />
            <span>Download Full Pricing Guide (PDF)</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {PLANS.map((plan, idx) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 shadow-md border ${
                idx === 1
                  ? "bg-[#00418d] text-white border-[#00418d] shadow-xl"
                  : "bg-white text-gray-800 border-blue-100"
              }`}
            >
              <h2
                className={`text-xl font-bold mb-2 ${
                  idx === 1 ? "text-[#f6c648]" : "text-[#042578]"
                }`}
              >
                {plan.name}
              </h2>
              <p className="text-3xl font-extrabold mb-4">
                {plan.price}{" "}
                <span
                  className={`text-sm font-normal ${
                    idx === 1 ? "text-blue-100" : "text-gray-500"
                  }`}
                >
                  {plan.unit}
                </span>
              </p>
              <ul className="space-y-2.5 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check
                      className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
                        idx === 1 ? "text-[#f6c648]" : "text-[#00418d]"
                      }`}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto rounded-2xl bg-white p-6 sm:p-8 shadow-md space-y-4"
        >
          <h2 className="text-2xl font-bold text-[#042578] text-center">
            Request a Custom Quote
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              required
              placeholder="Company Name"
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#00418d] focus:outline-none"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Work Email"
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#00418d] focus:outline-none"
            />
          </div>
          <select
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#00418d] focus:outline-none"
          >
            <option>Under 25 assessments / year</option>
            <option>25–100 / year</option>
            <option>100–500 / year</option>
            <option>500+ / year (Enterprise)</option>
          </select>
          <button
            type="submit"
            className="w-full rounded-full bg-[#f73e5d] py-3 text-sm font-semibold text-white hover:bg-[#e12e4c] transition-colors shadow"
          >
            Submit Inquiry
          </button>
        </form>
      </section>

      <ThankYouModal
        open={open}
        title="Thank You for Your Inquiry!"
        message="Our sales team has received your request and will reach out shortly with tailored pricing."
        onClose={() => setOpen(false)}
      />
    </div>
  );
}
