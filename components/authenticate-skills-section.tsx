import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-12 md:py-16 bg-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-8 lg:gap-10">
          {/* Left stacked cards */}
          <div className="relative mx-auto w-full max-w-[300px] h-[300px] sm:h-[340px]">
            <div className="absolute top-2 left-0 w-[68%] h-[82%] -rotate-6 hover:rotate-0 hover:scale-[1.03] hover:z-20 transition-all duration-500 ease-out z-10 rounded-xl shadow-lg overflow-hidden bg-white">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional taking a skill assessment"
                fill
                sizes="(max-width: 768px) 220px, 240px"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-2 right-0 w-[68%] h-[82%] rotate-6 hover:rotate-0 hover:scale-[1.03] hover:z-20 transition-all duration-500 ease-out rounded-xl shadow-md overflow-hidden bg-white">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Verified digital technology environment"
                fill
                sizes="(max-width: 768px) 220px, 240px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Center copy */}
          <div className="text-center px-2">
            <span className="inline-block mb-3 rounded-full bg-[#e8f2ff] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00418d]">
              Secure Centers
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#00418d] mb-4 leading-tight">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#00418d] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#042578] transition-colors"
              >
                <span>Schedule Assessment</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="/downloads/skillkwiz-sample-report.pdf"
                download="skillkwiz-sample-report.pdf"
                className="inline-flex items-center rounded-full border border-[#00418d] px-5 py-2.5 text-sm font-semibold text-[#00418d] hover:bg-[#e8f2ff] transition-colors"
              >
                Sample Report
              </a>
            </div>
          </div>

          {/* Right stacked cards */}
          <div className="relative mx-auto w-full max-w-[300px] h-[300px] sm:h-[340px]">
            <div className="absolute top-2 right-0 w-[68%] h-[82%] rotate-[6deg] hover:rotate-0 hover:scale-[1.03] hover:z-20 transition-all duration-500 ease-out z-10 rounded-xl shadow-lg overflow-hidden bg-white">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Candidate working at secure workstation"
                fill
                sizes="(max-width: 768px) 220px, 240px"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-2 left-0 w-[68%] h-[82%] -rotate-6 hover:rotate-0 hover:scale-[1.03] hover:z-20 transition-all duration-500 ease-out rounded-xl shadow-md overflow-hidden bg-white">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional reviewing verified skill data"
                fill
                sizes="(max-width: 768px) 220px, 240px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
