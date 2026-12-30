"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { X, Download, Clock } from "lucide-react";
import { downloadGeneratedPdf } from "@/lib/downloads";

interface BlogArticle {
  img: string;
  title: string;
  subtitle: string;
  readTime: string;
  summary: string;
}

const featuredPosts: BlogArticle[] = [
  {
    img: "/images/blogpage/1.png",
    title: "The Importance of Upskilling in Today's Job Market",
    subtitle: "Why Upskilling Matters in 2025",
    readTime: "5 min read",
    summary:
      "Rapid shifts in AI, cloud infrastructure, and automation mean roles evolve faster than ever. Organizations that invest in structured upskilling and verified assessments retain top talent and stay competitive.",
  },
  {
    img: "/images/blogpage/2.png",
    title: "How Gamified Learning Enhances Skill Retention",
    subtitle: "The Psychology Behind Gamification",
    readTime: "4 min read",
    summary:
      "Short feedback loops, clear milestones, and practical challenges increase engagement and memory retention during learning. Pairing interactive modules with proctored assessments validates real-world mastery.",
  },
  {
    img: "/images/blogpage/3.png",
    title: "Soft Skills vs. Hard Skills: What Matters More?",
    subtitle: "The Difference Between Soft and Hard Skills",
    readTime: "6 min read",
    summary:
      "Technical proficiency opens doors, while communication, adaptability, and leadership sustain long-term success. Modern hiring teams evaluate both objectively using balanced skill frameworks.",
  },
];

const secondaryPosts: BlogArticle[] = [
  {
    img: "/images/blogpage/4.png",
    title: "Top 10 Tech Skills That Can Land You a High-Paying Job",
    subtitle: "Why Tech Skills Are Essential in 2025",
    readTime: "7 min read",
    summary:
      "From TypeScript and Python to cloud security, SQL analytics, and AI engineering, verified proficiency in high-demand technical skills helps candidates stand out immediately to recruiters.",
  },
  {
    img: "/images/blogpage/5.png",
    title: "How to Stay Motivated While Learning New Skills",
    subtitle: "Why Motivation Is Key to Skill Development",
    readTime: "4 min read",
    summary:
      "Setting measurable goals, tracking incremental benchmarks, and validating progress with objective assessments transforms continuous learning into a sustainable career habit.",
  },
];

const knowledgeArticles: BlogArticle[] = [
  {
    img: "/images/blogpage/6.png",
    title: "The Future of Online Learning",
    subtitle: "Trends to Watch",
    readTime: "5 min read",
    summary:
      "Hybrid skill centers combine the convenience of online preparation with the integrity of authenticated, proctored evaluations.",
  },
  {
    img: "/images/blogpage/7.png",
    title: "5 Essential Skills to Boost Your Career",
    subtitle: "Career Readiness",
    readTime: "4 min read",
    summary:
      "Structured problem solving, data literacy, clear communication, digital fluency, and adaptability remain foundational across industries.",
  },
  {
    img: "/images/blogpage/8.png",
    title: "How Gamification Enhances Learning & Engagement",
    subtitle: "Learning Science",
    readTime: "5 min read",
    summary:
      "Well-designed challenges turn passive reading into active mastery while keeping learners motivated over time.",
  },
  {
    img: "/images/blogpage/1.png",
    title: "Why Verified Skill Reports Outperform Resumes",
    subtitle: "Hiring Insights",
    readTime: "6 min read",
    summary:
      "Objective percentile scores eliminate guesswork in early-stage screening and cut down redundant technical interview rounds.",
  },
  {
    img: "/images/blogpage/4.png",
    title: "The Power of Microlearning",
    subtitle: "Modern Training",
    readTime: "3 min read",
    summary:
      "Focused 10-minute learning modules help busy professionals build practical skills without disrupting daily work.",
  },
  {
    img: "/images/blogpage/2.png",
    title: "Revolutionizing the Way We Assess Talent",
    subtitle: "Talent Strategy",
    readTime: "5 min read",
    summary:
      "Biometric verification, locked-down environments, and AI-assisted scoring deliver trustworthy hiring data at scale.",
  },
];

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  useEffect(() => {
    if (!activeArticle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [activeArticle]);

  const handleDownloadArticle = (article: BlogArticle) => {
    const slug = article.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    downloadGeneratedPdf(`skillkwiz-${slug}.pdf`, article.title, [
      `Category: ${article.subtitle}  |  ${article.readTime}`,
      "",
      article.summary,
      "",
      "Published by SkillKwiz - Verified Skills, Simplified Hiring",
      "Website: https://skillkwiz.com | info@skillkwiz.com",
      "Note: Dummy article summary PDF for demonstration purposes.",
    ]);
  };

  return (
    <div className="bg-white pt-[92px] pb-12">
      <section className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block mb-2 rounded-full bg-[#e8f2ff] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00418d]">
            SkillKwiz Blog
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#042578] mb-3">
            Mastering Knowledge &amp; Growth
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-gray-600 leading-relaxed">
            In a world of constant change, continuous learning is the key to
            long-term career and organizational success. Explore insights on
            skill assessments, hiring, and professional growth.
          </p>

          {/* Animated Hover Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {featuredPosts.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  hoveredIndex === index
                    ? "w-24 sm:w-40 bg-[#00418d]"
                    : "w-12 sm:w-20 bg-[#c3dfff]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Featured Posts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {featuredPosts.map((post, index) => (
            <article
              key={post.title}
              onClick={() => setActiveArticle(post)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group flex flex-col cursor-pointer rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={post.img}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <p className="text-xs font-semibold text-[#00418d] mb-1.5">
                  {post.subtitle}
                </p>
                <h2 className="text-lg font-bold text-[#042578] mb-2 group-hover:text-[#00418d]">
                  {post.title}
                </h2>
                <p className="text-xs text-gray-600 line-clamp-2 mb-4 flex-grow">
                  {post.summary}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                  <span className="font-semibold text-[#00418d] group-hover:underline">
                    Read Article →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Secondary Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {secondaryPosts.map((post) => (
            <article
              key={post.title}
              onClick={() => setActiveArticle(post)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={post.img}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold text-[#00418d] mb-1">
                  {post.subtitle}
                </p>
                <h2 className="text-xl font-bold text-[#042578] mb-2 group-hover:text-[#00418d]">
                  {post.title}
                </h2>
                <p className="text-sm text-gray-600">{post.summary}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Knowledge Articles */}
        <div className="rounded-2xl bg-[#f5f9ff] p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#042578] mb-2">
            More Insights &amp; Articles
          </h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-3xl mb-6">
            Knowledge is the foundation of growth. Embrace new ideas, sharpen
            your skills, and stay inspired with insights that empower you to
            achieve more in both your personal and professional journey.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {knowledgeArticles.map((article) => (
              <button
                key={article.title}
                type="button"
                onClick={() => setActiveArticle(article)}
                className="flex gap-4 items-center rounded-xl bg-white p-3.5 text-left shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={article.img}
                    alt={article.title}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#00418d] mb-0.5">
                    {article.subtitle} · {article.readTime}
                  </p>
                  <h3 className="text-sm sm:text-base font-bold text-[#042578]">
                    {article.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close article"
              className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-1.5 text-gray-700 hover:bg-white shadow"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative h-52 w-full">
              <Image
                src={activeArticle.img}
                alt={activeArticle.title}
                fill
                sizes="600px"
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold text-[#00418d] mb-1">
                {activeArticle.subtitle} · {activeArticle.readTime}
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#042578] mb-3">
                {activeArticle.title}
              </h2>
              <p className="text-sm leading-relaxed text-gray-700 mb-6">
                {activeArticle.summary}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleDownloadArticle(activeArticle)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#00418d] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#042578] transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Summary (PDF)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
