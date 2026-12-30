"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

interface CarouselSlide {
  letters: string[];
  title: string;
  description: string;
  backgroundImage: string;
  ctaLabel: string;
  ctaHref: string;
  align: "left" | "center";
}

const SLIDES: CarouselSlide[] = [
  {
    letters: ["S", "K", "I", "L", "L"],
    title: "Skill Assessment",
    description:
      "Evaluate your knowledge with our comprehensive, authenticated skill tests conducted in secure centers.",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
    ctaLabel: "Get Started",
    ctaHref: "/services",
    align: "left",
  },
  {
    letters: ["Q", "U", "I", "Z"],
    title: "Quiz Excellence",
    description:
      "Interactive quizzes designed by industry experts to benchmark technical, professional, and soft skills.",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
    ctaLabel: "Explore Services",
    ctaHref: "/services",
    align: "left",
  },
  {
    letters: ["L", "E", "A", "R", "N"],
    title: "Learning Journey",
    description:
      "Continuous improvement through detailed, data-driven skill reports and personalized feedback.",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
    ctaLabel: "About SkillKwiz",
    ctaHref: "/about",
    align: "left",
  },
  {
    letters: ["H", "I", "R", "E"],
    title: "Hiring Simplified",
    description:
      "Connect verified skills with the right opportunities and eliminate lengthy technical screening rounds.",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
    ctaLabel: "Sign Up Free",
    ctaHref: "/services?mode=signup",
    align: "center",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isTransitioningRef = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goToSlide = useCallback((index: number) => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    setCurrentSlide(((index % SLIDES.length) + SLIDES.length) % SLIDES.length);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      isTransitioningRef.current = false;
    }, 450);
  }, []);

  const nextSlide = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentSlide - 1);
  }, [currentSlide, goToSlide]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <section
      aria-label="Featured SkillKwiz Highlights"
      className="relative w-full overflow-hidden bg-[#f4f8ff]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative h-[400px] sm:h-[440px] md:h-[500px] lg:h-[540px] w-full">
        {SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          const isPrev =
            index === (currentSlide - 1 + SLIDES.length) % SLIDES.length;

          return (
            <div
              key={slide.title}
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full transition-all duration-700 ease-out will-change-transform ${
                isActive
                  ? "opacity-100 translate-x-0 z-10 pointer-events-auto"
                  : isPrev
                    ? "opacity-0 -translate-x-10 z-0 pointer-events-none"
                    : "opacity-0 translate-x-10 z-0 pointer-events-none"
              }`}
            >
              {/* Slide Background Image */}
              <div className="absolute inset-0 bg-white">
                <Image
                  src={slide.backgroundImage}
                  alt={`${slide.title} — ${slide.description}`}
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  className="object-cover object-center sm:object-right md:object-center"
                />
                {/* High-contrast gradient scrim so text is legible over every light slide */}
                <div
                  className={
                    slide.align === "center"
                      ? "absolute inset-0 bg-gradient-to-b from-[#042578]/80 via-[#00418d]/65 to-[#042578]/80"
                      : "absolute inset-0 bg-gradient-to-r from-[#042578]/90 via-[#00418d]/70 to-[#042578]/25"
                  }
                />
              </div>

              {/* Slide Content */}
              <div
                className={`relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 sm:px-10 md:px-16 ${
                  slide.align === "center"
                    ? "items-center text-center"
                    : "items-start text-left"
                }`}
              >
                {/* Animated Letter Tiles */}
                <div
                  className={`mb-5 flex flex-wrap gap-2 sm:gap-3 ${
                    slide.align === "center"
                      ? "justify-center"
                      : "justify-start"
                  }`}
                >
                  {slide.letters.map((letter, letterIndex) => (
                    <span
                      key={`${slide.title}-${letterIndex}`}
                      className={`inline-flex h-11 w-11 sm:h-14 sm:w-14 md:h-16 md:w-16 items-center justify-center rounded-xl bg-white/95 text-[#00418d] text-xl sm:text-2xl md:text-3xl font-extrabold shadow-lg transition-all duration-500 ${
                        isActive
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-4"
                      }`}
                      style={{
                        transitionDelay: `${letterIndex * 60}ms`,
                      }}
                    >
                      {letter}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h1 className="mb-3 max-w-2xl text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow">
                  <span className="bg-gradient-to-r from-[#ffffff] via-[#e2f0ff] to-[#f6c648] bg-clip-text text-transparent">
                    {slide.title}
                  </span>
                </h1>

                {/* Description */}
                <p className="mb-6 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-blue-50">
                  {slide.description}
                </p>

                {/* CTA */}
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={slide.ctaHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#f73e5d] px-6 py-2.5 sm:px-7 sm:py-3 text-sm sm:text-base font-semibold text-white shadow-lg hover:bg-[#e12e4c] transition-all hover:scale-[1.02]"
                  >
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/resources"
                    className="inline-flex items-center rounded-full border border-white/60 bg-white/10 px-5 py-2.5 sm:py-3 text-sm font-medium text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
                  >
                    Download Brochure
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#00418d] shadow-md hover:bg-white hover:scale-105 transition-all"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#00418d] shadow-md hover:bg-white hover:scale-105 transition-all"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-0 right-0 z-20 flex items-center justify-center gap-2">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}: ${slide.title}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "w-8 bg-[#f73e5d]"
                : "w-2.5 bg-white/70 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
