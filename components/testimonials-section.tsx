"use client";

import { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  quote: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Jennifer Cooper",
    title: "Startup Founder, TechFlow",
    quote:
      "SkillKwiz has transformed our hiring process. We've reduced our time-to-hire by 40% and improved candidate quality significantly. The detailed skill reports give us confidence in every hiring decision.",
    image: "/images/homepage/6.png",
  },
  {
    id: 2,
    name: "Michael Donovan",
    title: "HR Director, Global Systems",
    quote:
      "As an enterprise with hundreds of technical hires annually, SkillKwiz has been invaluable. Their comprehensive skill assessments and secure testing environment ensure we get accurate insights into candidate capabilities.",
    image: "/images/homepage/5.png",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    title: "Talent Acquisition, InnovateTech",
    quote:
      "The flexibility of SkillKwiz's platform is what sets it apart. We can customize assessments to our specific needs, and the detailed reports help us make data-driven hiring decisions every time.",
    image: "/images/homepage/6.png",
  },
  {
    id: 4,
    name: "David Chen",
    title: "CTO, FutureTech Solutions",
    quote:
      "The technical assessments from SkillKwiz have been spot-on. We're able to quickly identify candidates with the right skills, saving our engineering team countless hours of interview time.",
    image: "/images/homepage/7.png",
  },
  {
    id: 5,
    name: "Emily Rodriguez",
    title: "Recruiting Manager, Innovate Inc",
    quote:
      "SkillKwiz has become an essential part of our hiring toolkit. The platform is intuitive, the assessments are comprehensive, and the customer support is exceptional.",
    image: "/images/homepage/6.png",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = testimonials.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const visible = [
    testimonials[prevIndex],
    testimonials[activeIndex],
    testimonials[nextIndex],
  ];

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, total]);

  return (
    <section
      className="py-12 md:py-16 bg-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-8">
          <span className="inline-block mb-2 rounded-full bg-[#e8f2ff] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00418d]">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#042578]">
            What Our Clients Say
          </h2>
        </div>

        <div className="relative px-2 md:px-12">
          {/* Navigation buttons */}
          <button
            type="button"
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#00418d] shadow-md border border-gray-100 hover:bg-[#e8f2ff] transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#00418d] shadow-md border border-gray-100 hover:bg-[#e8f2ff] transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 mb-6">
            {visible.map((testimonial, slot) => {
              const isCenter = slot === 1;
              return (
                <div
                  key={`${testimonial.id}-${slot}`}
                  className={`rounded-2xl transition-all duration-500 ease-out flex flex-col items-center text-center ${
                    isCenter
                      ? "md:col-span-6 bg-[#00418d] text-white p-6 sm:p-8 shadow-xl scale-100"
                      : "hidden md:flex md:col-span-3 bg-[#f1f6fd] text-gray-800 p-5 opacity-85 hover:opacity-100 shadow-sm cursor-pointer"
                  }`}
                  onClick={() => {
                    if (!isCenter) {
                      setActiveIndex(slot === 0 ? prevIndex : nextIndex);
                    }
                  }}
                >
                  <div
                    className={`relative rounded-full overflow-hidden mb-3 border-2 flex-shrink-0 ${
                      isCenter
                        ? "h-16 w-16 sm:h-20 sm:w-20 border-[#f6c648]"
                        : "h-12 w-12 border-[#00418d]/30"
                    }`}
                  >
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <h3
                    className={`font-bold ${
                      isCenter ? "text-lg text-white" : "text-sm text-[#042578]"
                    }`}
                  >
                    {testimonial.name}
                  </h3>
                  <p
                    className={`${
                      isCenter
                        ? "text-xs sm:text-sm text-blue-100"
                        : "text-xs text-gray-500"
                    }`}
                  >
                    {testimonial.title}
                  </p>
                  <div className="flex mt-2 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`fill-[#f6c648] text-[#f6c648] ${
                          isCenter ? "w-4 h-4" : "w-3 h-3"
                        }`}
                      />
                    ))}
                  </div>
                  <p
                    className={`leading-relaxed ${
                      isCenter
                        ? "text-sm sm:text-[15px] text-white/95"
                        : "text-xs text-gray-600 line-clamp-4"
                    }`}
                  >
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </div>
              );
            })}
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2">
            {testimonials.map((t, index) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-7 bg-[#00418d]"
                    : "w-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
