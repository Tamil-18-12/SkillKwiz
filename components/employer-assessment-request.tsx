"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import ThankYouModal from "@/components/thank-you-modal";

const AVAILABLE_SKILLS = [
  "C++",
  "Python",
  "C#",
  "Java",
  "React",
  "TypeScript",
  "SQL",
  "AWS",
];

export default function EmployerAssessmentRequest() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "C++",
    "Python",
  ]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setModalOpen(true);
  };

  return (
    <form onSubmit={handleSubmit} className="text-white">
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">
        Employer Skill Assessment Request
      </h1>

      <div className="space-y-5">
        <div>
          <label className="block text-sm mb-1.5">Candidate Name</label>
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1.5">Candidate Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              required
              className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
          </div>
          <div>
            <label className="block text-sm mb-1.5">Candidate Phone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter Phone No."
              required
              className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1.5">Candidate ID Proof</label>
            <select className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]">
              <option>PAN Card</option>
              <option>Aadhaar Card</option>
              <option>Voter ID</option>
              <option>Passport</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1.5">
              Upload Resume <span className="text-[#f73e5d]">*</span>
            </label>
            <label className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white hover:bg-[#2a374b] flex items-center cursor-pointer transition-colors">
              <Upload className="w-4 h-4 mr-2 text-[#8cc8ff] flex-shrink-0" />
              <span className="truncate">
                {resumeName || "Upload Resume (.pdf, .doc, .docx)"}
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
        </div>

        {/* Interactive Skills Selector */}
        <div>
          <label className="block text-sm mb-1.5">
            Skills (Click to select or remove)
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <select className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]">
              <option>IT</option>
              <option>Accounting</option>
              <option>Finance</option>
              <option>Law</option>
              <option>Pharmacy</option>
              <option>Architecture</option>
            </select>
            <select className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]">
              <option>Programming Languages</option>
              <option>Frameworks</option>
              <option>Databases</option>
              <option>Cloud &amp; DevOps</option>
            </select>
          </div>
          <div className="bg-[#1f2937] rounded-lg p-3.5 flex flex-wrap gap-2">
            {AVAILABLE_SKILLS.map((skill) => {
              const active = selectedSkills.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#f6c648] text-[#042578] shadow"
                      : "bg-white/10 text-gray-200 hover:bg-white/20"
                  }`}
                >
                  {active ? `✓ ${skill}` : `+ ${skill}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cost Unit & Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-sm mb-1.5">Department</label>
            <select className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]">
              <option>HR</option>
              <option>Finance</option>
              <option>Operations</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1.5">Cost Unit</label>
            <select className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]">
              <option>Talent Acquisition</option>
              <option>Recruitment</option>
              <option>Staffing</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1.5">Payment Card</label>
            <select className="w-full bg-[#1f2937] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]">
              <option>ICICI Card</option>
              <option>HDFC Card</option>
              <option>SBI Card</option>
              <option>Axis Card</option>
            </select>
          </div>
        </div>

        <p className="text-center text-xs text-blue-100 leading-relaxed">
          I authorize Delos Infosystems Private Limited to debit the credit card
          account stated above for US $40 as payment for conducting the skill
          assessment of the specified job candidate. (Simulated in demo mode.)
        </p>

        <div className="flex justify-center pt-1">
          <button
            type="submit"
            className="px-10 py-3 rounded-lg bg-[#f73e5d] text-sm sm:text-base font-semibold text-white hover:bg-[#e12e4c] transition-colors shadow"
          >
            Submit Request
          </button>
        </div>
      </div>

      <ThankYouModal
        open={modalOpen}
        title="Thank You! Request Submitted"
        message={`Your assessment request for ${firstName || "the candidate"} (${selectedSkills.join(", ") || "selected skills"}) has been submitted successfully.`}
        onClose={() => setModalOpen(false)}
      />
    </form>
  );
}
