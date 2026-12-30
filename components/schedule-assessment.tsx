"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import ThankYouModal from "@/components/thank-you-modal";

const EMPLOYERS: Record<string, { name: string; skills: string }> = {
  microsoft: {
    name: "Microsoft",
    skills: "C#, SQL Server, Web 2.0, and React",
  },
  google: {
    name: "Google",
    skills: "TypeScript, Go, System Design, and Cloud Architecture",
  },
  amazon: {
    name: "Amazon",
    skills: "Java, AWS, Distributed Systems, and SQL",
  },
  meta: {
    name: "Meta",
    skills: "React, GraphQL, Python, and Algorithms",
  },
  linkedin: {
    name: "LinkedIn",
    skills: "Java, Kafka, Data Structures, and API Design",
  },
};

export default function ScheduleAssessment() {
  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [country, setCountry] = useState("India");
  const [zipCode, setZipCode] = useState("560041");
  const [centre, setCentre] = useState("Bangalore — Jayanagar Secure Center");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const employer = EMPLOYERS[selectedCompany] ?? EMPLOYERS.microsoft;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setModalOpen(true);
  };

  return (
    <form onSubmit={handleSubmit} className="text-white">
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-1.5">
        Schedule Assessment
      </h1>
      <p className="text-center text-sm text-blue-100 mb-6">
        Register for your preferred skill assessment slot
      </p>

      <div className="space-y-6">
        <p className="text-center text-sm sm:text-base text-blue-50 max-w-2xl mx-auto">
          Great! Multiple employers have authorized you to take a skill
          assessment with SkillKwiz. Choose one below. You can revisit this page
          to schedule for others.
        </p>

        {/* Company Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {Object.entries(EMPLOYERS).map(([key, item]) => {
            const isSelected = selectedCompany === key;
            return (
              <button
                key={key}
                type="button"
                className={`flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-white transition-all ${
                  isSelected
                    ? "bg-[#00418d] ring-2 ring-[#f6c648]"
                    : "bg-[#1f2937] hover:bg-[#2a374b]"
                }`}
                onClick={() => setSelectedCompany(key)}
              >
                <span
                  className={`h-3 w-3 rounded-full ${
                    isSelected ? "bg-green-400" : "bg-gray-500"
                  }`}
                />
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Dynamic Employer Info Box */}
        <div className="bg-[#00418d]/80 border border-white/15 rounded-xl p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#f6c648] mt-0.5 flex-shrink-0" />
          <p className="text-sm leading-relaxed">
            <strong>{employer.name}</strong> has authorized you to take an
            assessment for <strong>{employer.skills}</strong>.
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1.5">Select Country</label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              >
                <option>India</option>
                <option>United States</option>
                <option>United Kingdom</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1.5">Select Zip Code</label>
              <select
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              >
                <option value="560041">560041 (Bangalore)</option>
                <option value="110001">110001 (New Delhi)</option>
                <option value="400001">400001 (Mumbai)</option>
                <option value="600001">600001 (Chennai)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1.5">
              Select Testing Centre
            </label>
            <select
              value={centre}
              onChange={(e) => setCentre(e.target.value)}
              className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            >
              <option>Bangalore — Jayanagar Secure Center</option>
              <option>Bangalore — Indiranagar Tech Center</option>
              <option>New Delhi — Connaught Place Center</option>
              <option>Mumbai — BKC Assessment Hub</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="assessment-date" className="block text-sm mb-1.5">
                Select a Date
              </label>
              <input
                id="assessment-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              />
            </div>

            <div>
              <label htmlFor="assessment-time" className="block text-sm mb-1.5">
                Select Time
              </label>
              <input
                id="assessment-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            className="px-12 py-3 rounded-lg bg-[#f73e5d] text-sm sm:text-base font-semibold text-white hover:bg-[#e12e4c] transition-colors shadow"
          >
            Confirm Slot
          </button>
        </div>
      </div>

      <ThankYouModal
        open={modalOpen}
        title="Thank You! Assessment Scheduled"
        message={`Your ${employer.name} skill assessment is booked at ${centre}${date ? ` on ${date}` : ""}${time ? ` at ${time}` : ""}. Please carry a valid government ID.`}
        onClose={() => setModalOpen(false)}
      />
    </form>
  );
}
