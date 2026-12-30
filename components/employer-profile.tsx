"use client";

import { useState } from "react";
import { Edit, Check } from "lucide-react";
import Image from "next/image";
import ThankYouModal from "@/components/thank-you-modal";

export default function EmployerProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("Robert Jane");
  const [company, setCompany] = useState("Amazon");
  const [department, setDepartment] = useState("Human Resources");
  const [phone, setPhone] = useState("+91-6380101407");
  const [thankYouOpen, setThankYouOpen] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
    setThankYouOpen(true);
  };

  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 bg-white/10 rounded-xl p-6">
        <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-[#f6c648] flex-shrink-0 bg-white">
          <Image
            src="/images/homepage/5.png"
            alt={`${name} profile photo`}
            fill
            sizes="144px"
            className="object-cover"
          />
        </div>

        <div className="flex-1 w-full">
          {!isEditing ? (
            <>
              <div className="flex justify-between items-start gap-4">
                <div className="text-center md:text-left w-full">
                  <h1 className="text-2xl sm:text-3xl font-bold mb-1">
                    {name}
                  </h1>
                  <h2 className="text-lg sm:text-xl text-[#f6c648] font-medium mb-4">
                    {company}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  aria-label="Edit profile"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-sm hover:bg-white/25 transition-colors flex-shrink-0"
                >
                  <Edit className="w-4 h-4" />
                  <span className="hidden sm:inline">Edit</span>
                </button>
              </div>

              <div className="space-y-2 text-sm sm:text-base text-center md:text-left">
                <p>
                  <span className="font-semibold text-blue-100">
                    Department:{" "}
                  </span>
                  {department}
                </p>
                <p>
                  <span className="font-semibold text-blue-100">
                    Contact No:{" "}
                  </span>
                  {phone}
                </p>
              </div>
            </>
          ) : (
            <form onSubmit={handleSave} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-[#1f2937] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  required
                />
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="bg-[#1f2937] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  required
                />
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="bg-[#1f2937] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  required
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-[#1f2937] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  required
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#f73e5d] px-4 py-2 text-sm font-semibold text-white hover:bg-[#e12e4c]"
                >
                  <Check className="h-4 w-4" />
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-lg bg-white/15 px-4 py-2 text-sm font-medium text-white hover:bg-white/25"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <ThankYouModal
        open={thankYouOpen}
        title="Profile Updated!"
        message="Thank you! Your employer profile changes have been saved."
        onClose={() => setThankYouOpen(false)}
      />
    </div>
  );
}
