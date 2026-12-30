import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import AboutVideoPlayer from "@/components/about-video-player";

const pillars = [
  {
    title: "OUR VISION",
    image: "/images/aboutpage/eye.gif",
    alt: "SkillKwiz Vision icon",
    description:
      "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on verified data, not guesswork.",
  },
  {
    title: "OUR MISSION",
    image: "/images/aboutpage/mission.gif",
    alt: "SkillKwiz Mission icon",
    description:
      "To deliver secure, AI-first skill evaluations in authenticated testing centers that give employers accurate, actionable insights and candidates a fair stage to prove their expertise.",
  },
  {
    title: "OUR PURPOSE",
    image: "/images/aboutpage/purpose.gif",
    alt: "SkillKwiz Purpose icon",
    description:
      "To build lasting stakeholder value by simplifying technical hiring, reducing time-to-hire, and bridging the gap between claimed resumes and proven capabilities.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white pt-[68px]">
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#042578]/70 z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-14 md:py-20 text-center">
          <span className="inline-block mb-3 rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#f6c648] backdrop-blur-sm">
            About SkillKwiz
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="max-w-3xl mx-auto text-sm sm:text-base text-blue-50 leading-relaxed mb-7">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/services?mode=signup"
              className="rounded-full bg-[#f73e5d] px-8 py-3 text-sm sm:text-base font-semibold text-white shadow-lg hover:bg-[#e12e4c] transition-all hover:scale-[1.02]"
            >
              Sign Up
            </Link>
            <a
              href="/downloads/skillkwiz-platform-brochure.pdf"
              download="skillkwiz-platform-brochure.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/10 px-6 py-3 text-sm sm:text-base font-medium text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Download Brochure</span>
            </a>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Purpose Cards */}
      <section className="w-full bg-[#f5f9ff] py-12 md:py-14">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group rounded-2xl bg-white p-6 shadow-md border border-blue-100/70 flex flex-col items-center text-center transition-all duration-300 ease-out hover:-translate-y-1.5 hover:bg-[#00418d] hover:shadow-xl"
            >
              <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#eef5ff] p-2 transition-colors group-hover:bg-white">
                <Image
                  src={pillar.image}
                  alt={pillar.alt}
                  width={96}
                  height={96}
                  className="h-20 w-20 object-contain"
                  unoptimized
                />
              </div>
              <h2 className="text-lg font-bold text-[#042578] mb-2.5 transition-colors group-hover:text-[#f6c648]">
                {pillar.title}
              </h2>
              <p className="text-sm leading-relaxed text-gray-600 transition-colors group-hover:text-blue-50">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Are */}
      <section className="w-full bg-white py-12 md:py-14">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <span className="inline-block mb-2 rounded-full bg-[#e8f2ff] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00418d]">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4">
              Who We Are
            </h2>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-4">
              We are your partner in skill assessment. Our expertise lies in
              evaluating skill levels in people and quantifying them accurately
              so organizations can hire, upskill, and deploy talent with
              complete confidence.
            </p>
            <blockquote className="border-l-4 border-[#f73e5d] pl-4 py-1 text-sm sm:text-base italic text-gray-700 mb-3">
              &ldquo;SkillKwiz has a single purpose and that is to create
              stakeholder value.&rdquo;
            </blockquote>
            <p className="text-sm font-semibold text-[#042578]">
              — Venugopal B A
              <span className="block font-normal text-gray-500">
                CEO, SkillKwiz
              </span>
            </p>
          </div>

          <div className="flex justify-center items-center gap-3 sm:gap-4">
            <div className="relative h-56 sm:h-64 w-28 sm:w-36 overflow-hidden rounded-2xl shadow-lg animate-float-delay-2">
              <Image
                src="/images/aboutpage/about_who_we_are-0.png"
                alt="SkillKwiz team collaboration"
                fill
                sizes="150px"
                className="object-cover"
              />
            </div>
            <div className="relative h-64 sm:h-72 w-28 sm:w-36 overflow-hidden rounded-2xl shadow-xl animate-float-delay-1">
              <Image
                src="/images/aboutpage/about_who_we_are-1.png"
                alt="Professionals discussing assessment insights"
                fill
                sizes="150px"
                className="object-cover"
              />
            </div>
            <div className="relative h-56 sm:h-64 w-28 sm:w-36 overflow-hidden rounded-2xl shadow-lg animate-float">
              <Image
                src="/images/aboutpage/about_who_we_are-2.png"
                alt="Modern workplace skill development"
                fill
                sizes="150px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-[#f5f9ff] py-12 md:py-14">
        <div className="max-w-6xl mx-auto px-6">
          <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-md grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 mx-auto w-full max-w-[260px]">
              <div className="overflow-hidden rounded-2xl shadow-lg">
                <div className="bg-[#f73e5d] p-3">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="Venugopal B A, CEO of SkillKwiz"
                    width={300}
                    height={300}
                    className="w-full h-auto rounded-xl object-cover bg-white"
                  />
                </div>
                <div className="bg-[#f73e5d] text-white text-center pb-3 pt-1 font-bold text-lg tracking-wide">
                  Venugopal B A · CEO
                </div>
              </div>
            </div>

            <div className="md:col-span-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#042578] mb-4">
                Leadership Vision
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-4">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section — Displays Actual Video Thumbnail Frame */}
      <section className="w-full bg-white py-12 md:py-14">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#042578] mb-2">
              See SkillKwiz in Action
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
              Discover how authenticated skill testing helps teams hire faster
              and with complete confidence.
            </p>
          </div>
          <AboutVideoPlayer
            src="/images/aboutpage/about_video.mp4"
            title="SkillKwiz Overview Video"
          />
        </div>
      </section>
    </div>
  );
}
