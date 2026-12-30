import { FileText, Download, ShieldCheck, BarChart3, Wallet } from "lucide-react";

const RESOURCES = [
  {
    title: "SkillKwiz Platform Brochure",
    description:
      "Complete overview of our authenticated assessment workflow, secure centers, and hiring integrations.",
    file: "/downloads/skillkwiz-platform-brochure.pdf",
    filename: "skillkwiz-platform-brochure.pdf",
    size: "PDF · Sample",
    icon: FileText,
  },
  {
    title: "Sample Candidate Skill Report",
    description:
      "Preview the exact verified percentile breakdown and biometric authentication badge delivered to employers.",
    file: "/downloads/skillkwiz-sample-report.pdf",
    filename: "skillkwiz-sample-report.pdf",
    size: "PDF · Sample",
    icon: BarChart3,
  },
  {
    title: "Security & Integrity Whitepaper",
    description:
      "Learn how facial recognition, locked-down workstations, and periodic checks guarantee trustworthy results.",
    file: "/downloads/skillkwiz-security-whitepaper.pdf",
    filename: "skillkwiz-security-whitepaper.pdf",
    size: "PDF · Sample",
    icon: ShieldCheck,
  },
  {
    title: "Flexible Pricing Guide",
    description:
      "Compare Pay-As-You-Go assessment credits, Growth packs, and Enterprise unlimited testing tiers.",
    file: "/downloads/skillkwiz-pricing-guide.pdf",
    filename: "skillkwiz-pricing-guide.pdf",
    size: "PDF · Sample",
    icon: Wallet,
  },
  {
    title: "Investor Overview Deck",
    description:
      "High-level summary of SkillKwiz's vision, leadership, and AI-first skill evaluation platform.",
    file: "/downloads/skillkwiz-investor-deck.pdf",
    filename: "skillkwiz-investor-deck.pdf",
    size: "PDF · Sample",
    icon: FileText,
  },
];

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-[#f5f9ff] pt-[92px] pb-14">
      <section className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="inline-block mb-2 rounded-full bg-[#e8f2ff] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00418d]">
            Downloads &amp; Guides
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#042578] mb-3">
            SkillKwiz Resources
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-gray-600">
            Download brochures, sample verified skill reports, security
            documentation, and pricing guides. All links download sample PDF
            files instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESOURCES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.filename}
                className="flex flex-col rounded-2xl bg-white p-6 shadow-sm border border-blue-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f2ff] text-[#00418d]">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-bold text-[#042578] mb-2">
                  {item.title}
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed flex-grow mb-5">
                  {item.description}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-xs font-medium text-gray-400">
                    {item.size}
                  </span>
                  <a
                    href={item.file}
                    download={item.filename}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066cc] hover:text-[#042578] hover:underline"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
