import Link from "next/link";
import { Download, Shield, TrendingUp, Cpu } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Shield,
    title: "Authenticated Integrity",
    desc: "Biometric verification and secure testing centers solve resume fraud and remote test compromise.",
  },
  {
    icon: Cpu,
    title: "AI-First Roadmap",
    desc: "Led by industry veteran Venugopal B A (24+ years in IT leadership) building data-driven talent intelligence.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Enterprise Model",
    desc: "Credit-based pricing and Enterprise subscriptions designed for recurring hiring and upskilling workflows.",
  },
];

export default function InvestorsPage() {
  return (
    <div className="min-h-screen bg-[#f5f9ff] pt-[92px] pb-14">
      <section className="max-w-5xl mx-auto px-6">
        <div className="rounded-2xl bg-[#00418d] text-white p-8 sm:p-10 text-center shadow-xl mb-10">
          <span className="inline-block mb-3 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#f6c648]">
            Investor Relations
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            Building the Future of Verified Hiring
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-blue-100 mb-6">
            SkillKwiz transforms how organizations evaluate, hire, and develop
            workforce talent using secure centers and objective skill data.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="/downloads/skillkwiz-investor-deck.pdf"
              download="skillkwiz-investor-deck.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-[#f6c648] px-6 py-2.5 text-sm font-semibold text-[#042578] hover:bg-[#ffd25d] transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Download Investor Deck (PDF)</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-white/60 px-6 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
            >
              Contact Leadership
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-6 shadow-sm border border-blue-100"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f2ff] text-[#00418d]">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-bold text-[#042578] mb-2">
                  {item.title}
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
