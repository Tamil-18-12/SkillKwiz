"use client";

import { useState } from "react";
import { Upload, CheckCircle2 } from "lucide-react";

interface EmployeeRegistrationProps {
  onNext: () => void;
}

export default function EmployeeRegistration({
  onNext,
}: EmployeeRegistrationProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [emailOtp, setEmailOtp] = useState("");
  const [phoneOtp, setPhoneOtp] = useState("");
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [resumeName, setResumeName] = useState("");

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setEmailOtp("");
    setPhoneOtp("");
    setEmailOtpSent(false);
    setPhoneOtpSent(false);
    setResumeName("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="text-white">
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">
        Employee Registration
      </h1>

      <div className="space-y-5">
        <div>
          <label className="block text-sm mb-1.5">Name</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First Name"
              required
              className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name"
              required
              className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm mb-1.5">Email</label>
          <div className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              required
              className="flex-1 bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
            <button
              type="button"
              className="bg-[#00418d] rounded-lg px-4 py-2.5 text-sm font-medium text-white hover:bg-[#042578] whitespace-nowrap transition-colors"
              onClick={() => setEmailOtpSent(true)}
            >
              {emailOtpSent ? "Resend OTP" : "Get OTP"}
            </button>
          </div>
          {emailOtpSent && (
            <div className="mt-2 flex items-center gap-3">
              <input
                type="text"
                value={emailOtp}
                onChange={(e) => setEmailOtp(e.target.value)}
                placeholder="Enter 6-digit OTP"
                className="w-44 bg-[#1f2937] rounded-lg px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              />
              <span className="inline-flex items-center gap-1 text-xs text-green-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Demo OTP sent
              </span>
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm mb-1.5">Phone</label>
          <div className="flex gap-2">
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter Phone No."
              required
              className="flex-1 bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
            <button
              type="button"
              className="bg-[#00418d] rounded-lg px-4 py-2.5 text-sm font-medium text-white hover:bg-[#042578] whitespace-nowrap transition-colors"
              onClick={() => setPhoneOtpSent(true)}
            >
              {phoneOtpSent ? "Resend OTP" : "Get OTP"}
            </button>
          </div>
          {phoneOtpSent && (
            <div className="mt-2 flex items-center gap-3">
              <input
                type="text"
                value={phoneOtp}
                onChange={(e) => setPhoneOtp(e.target.value)}
                placeholder="Enter 6-digit OTP"
                className="w-44 bg-[#1f2937] rounded-lg px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              />
              <span className="inline-flex items-center gap-1 text-xs text-green-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Demo OTP sent
              </span>
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm mb-1.5">Upload Resume</label>
          <label className="w-full bg-[#1f2937] rounded-lg px-4 py-3 text-sm text-white hover:bg-[#2a374b] flex items-center cursor-pointer transition-colors">
            <Upload className="w-4 h-4 mr-2 text-[#8cc8ff]" />
            <span className="truncate">
              {resumeName || "Upload your Resume (.pdf, .doc, .docx)"}
            </span>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) =>
                setResumeName(e.target.files?.[0]?.name || "")
              }
            />
          </label>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-3">
          <button
            type="submit"
            className="px-10 py-2.5 rounded-lg bg-[#f73e5d] text-sm font-semibold text-white hover:bg-[#e12e4c] transition-colors shadow"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-10 py-2.5 rounded-lg bg-white/15 text-sm font-semibold text-white hover:bg-white/25 transition-colors"
          >
            Reset
          </button>
        </div>
      </div>
    </form>
  );
}
