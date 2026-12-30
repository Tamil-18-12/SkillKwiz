import Image from "next/image";
import Link from "next/link";

const features = [
  {
    title: "Skill Library",
    image: "/images/homepage/books.gif",
    alt: "Skill Library animated icon",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    tiltClass: "md:-rotate-3 md:hover:rotate-0",
  },
  {
    title: "Secure Testing",
    image: "/images/homepage/guard.gif",
    alt: "Secure Testing animated icon",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition and periodic validation throughout the test.",
    tiltClass: "md:scale-[1.03] md:z-20",
  },
  {
    title: "Flexible Pricing",
    image: "/images/homepage/dollar.gif",
    alt: "Flexible Pricing animated icon",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    tiltClass: "md:rotate-3 md:hover:rotate-0",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="relative py-12 md:py-16 text-white overflow-hidden bg-[#042578]">
      {/* Subtle branded background texture */}
      <div className="absolute inset-0 z-0 opacity-35">
        <Image
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
      </div>
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#042578]/85 via-[#00418d]/75 to-[#042578]/90" />

      {/* Subtle centered globe accent */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex justify-center opacity-25"
        aria-hidden="true"
      >
        <Image
          src="/images/homepage/home_globe.gif"
          alt=""
          width={520}
          height={320}
          className="w-full max-w-xl h-auto object-contain"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-2xl mx-auto mb-10 text-sm sm:text-base text-blue-100 leading-relaxed">
          Discover our unique value propositions designed to enhance your
          recruitment strategy. Experience the difference SkillKwiz can make in
          your organization.
        </p>

        {/* Responsive Cards Grid with Smooth Hover Animations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7 items-stretch mb-10">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`group rounded-2xl bg-white p-6 text-gray-800 shadow-lg transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl ${feature.tiltClass}`}
            >
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-[#e6f2ff] flex items-center justify-center overflow-hidden shadow-inner group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src={feature.image}
                    alt={feature.alt}
                    width={64}
                    height={64}
                    className="h-14 w-14 object-contain"
                    unoptimized
                  />
                </div>
              </div>
              <h3 className="text-[#00418d] text-xl font-bold text-center mb-2.5">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-center text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-2">
            Join the Talent Revolution
          </h3>
          <p className="max-w-xl mx-auto mb-6 text-sm sm:text-base text-blue-100">
            Take the first step towards transforming your hiring process. Make
            selections backed by verified skill assessments.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/services?mode=signup"
              className="inline-flex items-center justify-center rounded-full bg-[#f6c648] px-8 py-3 text-sm sm:text-base font-semibold text-[#042578] shadow-md hover:bg-[#ffcf56] transition-all hover:scale-[1.02]"
            >
              Get Started
            </Link>
            <a
              href="/downloads/skillkwiz-platform-brochure.pdf"
              download="skillkwiz-platform-brochure.pdf"
              className="inline-flex items-center justify-center rounded-full border border-white/60 bg-white/10 px-6 py-3 text-sm sm:text-base font-medium text-white hover:bg-white/20 transition-colors"
            >
              Download Brochure
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
