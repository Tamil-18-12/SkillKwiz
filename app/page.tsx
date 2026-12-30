import LetterCarousel from "@/components/letter-carousel";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import TestimonialsSection from "@/components/testimonials-section";
import LoginSection from "@/components/login-section";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white pt-[68px]">
      {/* Hero Banner Carousel (All 4 Original Slides, Clear of Fixed Header) */}
      <LetterCarousel />

      {/* Brand Tagline Strip */}
      <div className="bg-[#f6c648] text-[#042578] shadow-sm">
        <div className="mx-auto max-w-7xl px-6 py-3 text-center">
          <p className="text-sm sm:text-base md:text-lg font-bold tracking-tight">
            SkillKwiz – Verified Skills, Simplified Hiring
          </p>
        </div>
      </div>

      {/* Main Sections */}
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
