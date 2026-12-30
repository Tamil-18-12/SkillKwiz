"use client";

import { useState, useMemo } from "react";
import { Search, MapPin, Download } from "lucide-react";
import { downloadCandidateReport } from "@/lib/downloads";
import ThankYouModal from "@/components/thank-you-modal";

interface Candidate {
  id: number;
  name: string;
  initial: string;
  company: string;
  gender: "male" | "female";
  jobFamily: string;
  skills: string[];
  percentile: number;
  location: string;
  color: string;
}

const CANDIDATES: Candidate[] = [
  {
    id: 1,
    name: "K. Pradeep Kishor",
    initial: "P",
    company: "SkillKwiz Verified",
    gender: "male",
    jobFamily: "software",
    skills: ["C#", "Java", "SQL"],
    percentile: 88,
    location: "Bangalore",
    color: "bg-green-600",
  },
  {
    id: 2,
    name: "Manoj Kumar",
    initial: "M",
    company: "SkillKwiz Verified",
    gender: "male",
    jobFamily: "data",
    skills: ["Python", "SQL", "Java"],
    percentile: 85,
    location: "Hyderabad",
    color: "bg-amber-600",
  },
  {
    id: 3,
    name: "Ananya Rao",
    initial: "A",
    company: "SkillKwiz Verified",
    gender: "female",
    jobFamily: "software",
    skills: ["C#", "SQL", "Python"],
    percentile: 91,
    location: "Bangalore",
    color: "bg-teal-600",
  },
  {
    id: 4,
    name: "Ravi Verma",
    initial: "R",
    company: "SkillKwiz Verified",
    gender: "male",
    jobFamily: "design",
    skills: ["Java", "SQL"],
    percentile: 82,
    location: "Chennai",
    color: "bg-blue-700",
  },
];

const SKILL_OPTIONS = ["C#", "Java", "SQL", "Python"];

export default function EmployerCandidateList() {
  const [query, setQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [jobFamily, setJobFamily] = useState("");
  const [selectedGenders, setSelectedGenders] = useState<string[]>([
    "male",
    "female",
  ]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [downloadedCandidate, setDownloadedCandidate] = useState<string | null>(
    null
  );

  const toggleGender = (gender: string) => {
    setSelectedGenders((prev) =>
      prev.includes(gender)
        ? prev.filter((g) => g !== gender)
        : [...prev, gender]
    );
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleClear = () => {
    setQuery("");
    setLocationFilter("");
    setJobFamily("");
    setSelectedGenders(["male", "female"]);
    setSelectedSkills([]);
  };

  const filteredCandidates = useMemo(() => {
    return CANDIDATES.filter((c) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.skills.some((s) => s.toLowerCase().includes(q));
      const loc = locationFilter.trim().toLowerCase();
      const matchesLoc = !loc || c.location.toLowerCase().includes(loc);
      const matchesFamily = !jobFamily || c.jobFamily === jobFamily;
      const matchesGender =
        selectedGenders.length === 0 || selectedGenders.includes(c.gender);
      const matchesSkills =
        selectedSkills.length === 0 ||
        selectedSkills.every((s) => c.skills.includes(s));
      return (
        matchesQuery &&
        matchesLoc &&
        matchesFamily &&
        matchesGender &&
        matchesSkills
      );
    });
  }, [query, locationFilter, jobFamily, selectedGenders, selectedSkills]);

  const handleViewReport = (candidate: Candidate) => {
    downloadCandidateReport(candidate);
    setDownloadedCandidate(candidate.name);
  };

  return (
    <div className="text-white">
      {/* Search Bar */}
      <div className="bg-[#1a2b4a] rounded-2xl p-3 mb-6 shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
          <div className="flex items-center px-3 py-2 bg-white/10 rounded-lg">
            <Search className="w-4 h-4 mr-2 text-blue-200 flex-shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Name or Skill"
              className="bg-transparent w-full text-sm focus:outline-none text-white placeholder-blue-200/70"
            />
          </div>
          <div className="flex items-center px-3 py-2 bg-white/10 rounded-lg">
            <MapPin className="w-4 h-4 mr-2 text-blue-200 flex-shrink-0" />
            <input
              type="text"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              placeholder="Location"
              className="bg-transparent w-full text-sm focus:outline-none text-white placeholder-blue-200/70"
            />
          </div>
          <div>
            <select
              value={jobFamily}
              onChange={(e) => setJobFamily(e.target.value)}
              className="w-full bg-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
            >
              <option value="" className="text-gray-900">
                All Job Families
              </option>
              <option value="software" className="text-gray-900">
                Software Development
              </option>
              <option value="data" className="text-gray-900">
                Data Science
              </option>
              <option value="design" className="text-gray-900">
                Design
              </option>
            </select>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleClear}
              className="px-3 py-2 text-sm text-blue-100 hover:text-white transition-colors"
            >
              Clear
            </button>
            <button
              type="button"
              className="bg-[#00a8e8] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-[#0092cc] transition-colors"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* Filter Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-[#00418d]/75 border border-white/15 rounded-xl overflow-hidden">
            <div className="px-4 py-3 text-base font-bold border-b border-white/15">
              Filters
            </div>

            <div className="p-4 border-b border-white/15">
              <h3 className="text-sm font-semibold mb-2.5">Gender</h3>
              <div className="space-y-2 text-sm">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedGenders.includes("male")}
                    onChange={() => toggleGender("male")}
                    className="w-4 h-4 mr-2 accent-[#f6c648]"
                  />
                  Male
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedGenders.includes("female")}
                    onChange={() => toggleGender("female")}
                    className="w-4 h-4 mr-2 accent-[#f6c648]"
                  />
                  Female
                </label>
              </div>
            </div>

            <div className="p-4">
              <h3 className="text-sm font-semibold mb-2.5">Skills</h3>
              <div className="space-y-2 text-sm">
                {SKILL_OPTIONS.map((skill) => (
                  <label key={skill} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedSkills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                      className="w-4 h-4 mr-2 accent-[#f6c648]"
                    />
                    {skill}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Candidate List */}
        <div className="lg:col-span-3 space-y-3">
          {filteredCandidates.length === 0 ? (
            <div className="bg-white/10 rounded-xl p-8 text-center text-sm text-blue-100">
              No candidates match the selected filters. Try clicking{" "}
              <button
                type="button"
                onClick={handleClear}
                className="underline font-semibold text-[#f6c648]"
              >
                Clear
              </button>
              .
            </div>
          ) : (
            filteredCandidates.map((candidate) => (
              <div
                key={candidate.id}
                className="bg-[#00418d]/60 border border-white/15 rounded-xl p-4 hover:bg-[#00418d]/80 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-full ${candidate.color} flex items-center justify-center text-white text-xl font-bold flex-shrink-0 shadow`}
                    >
                      {candidate.initial}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">{candidate.name}</h3>
                      <p className="text-xs text-blue-200">
                        {candidate.company}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs sm:text-sm text-blue-50">
                        <span>Skills: {candidate.skills.join(", ")}</span>
                        <span className="hidden sm:inline text-blue-300">|</span>
                        <span className="font-semibold text-[#f6c648]">
                          {candidate.percentile}th Percentile
                        </span>
                        <span className="hidden sm:inline text-blue-300">|</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {candidate.location}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleViewReport(candidate)}
                    className="inline-flex items-center justify-center gap-1.5 bg-[#00a8e8] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#0092cc] transition-colors flex-shrink-0"
                  >
                    <Download className="h-4 w-4" />
                    <span>View Report</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <ThankYouModal
        open={Boolean(downloadedCandidate)}
        title="Report Downloaded!"
        message={`A dummy PDF skill assessment report for ${downloadedCandidate ?? "this candidate"} has been downloaded to your device.`}
        onClose={() => setDownloadedCandidate(null)}
      />
    </div>
  );
}
