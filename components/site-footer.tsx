import Link from "next/link";
import { Download } from "lucide-react";
import BrandLogo from "@/components/brand-logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#003b8e] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand / About Column */}
          <div>
            <div className="mb-4">
              <Link href="/" className="inline-block">
                <BrandLogo variant="footer" />
              </Link>
            </div>
            <p className="text-sm text-blue-100 leading-relaxed mb-4">
              SkillKwiz is at the forefront of transforming recruitment with
              innovative assessment solutions and best-in-class support.
            </p>
            <div className="flex items-center gap-3 text-sm">
              <Link
                href="/contact"
                className="text-[#9fd0ff] hover:text-white hover:underline transition-colors"
              >
                Contact
              </Link>
              <span className="text-blue-400">|</span>
              <Link
                href="/sales"
                className="text-[#9fd0ff] hover:text-white hover:underline transition-colors"
              >
                Sales
              </Link>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-base font-semibold mb-3 text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-blue-100">
              <li>
                <Link href="/" className="hover:text-[#f6c648] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#f6c648] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-[#f6c648] transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-[#f6c648] transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="hover:text-[#f6c648] transition-colors"
                >
                  Resources
                </Link>
              </li>
              <li>
                <Link
                  href="/investors"
                  className="hover:text-[#f6c648] transition-colors"
                >
                  Investors
                </Link>
              </li>
            </ul>
          </div>

          {/* Downloads Column */}
          <div>
            <h3 className="text-base font-semibold mb-3 text-white">
              Downloads
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/downloads/skillkwiz-platform-brochure.pdf"
                  download="skillkwiz-platform-brochure.pdf"
                  className="inline-flex items-center gap-1.5 text-[#8cc8ff] hover:text-white hover:underline transition-colors"
                >
                  <Download className="h-3.5 w-3.5 flex-shrink-0" />
                  <span>Platform Brochure (PDF)</span>
                </a>
              </li>
              <li>
                <a
                  href="/downloads/skillkwiz-sample-report.pdf"
                  download="skillkwiz-sample-report.pdf"
                  className="inline-flex items-center gap-1.5 text-[#8cc8ff] hover:text-white hover:underline transition-colors"
                >
                  <Download className="h-3.5 w-3.5 flex-shrink-0" />
                  <span>Sample Skill Report (PDF)</span>
                </a>
              </li>
              <li>
                <a
                  href="/downloads/skillkwiz-security-whitepaper.pdf"
                  download="skillkwiz-security-whitepaper.pdf"
                  className="inline-flex items-center gap-1.5 text-[#8cc8ff] hover:text-white hover:underline transition-colors"
                >
                  <Download className="h-3.5 w-3.5 flex-shrink-0" />
                  <span>Security Whitepaper (PDF)</span>
                </a>
              </li>
              <li>
                <a
                  href="/downloads/skillkwiz-pricing-guide.pdf"
                  download="skillkwiz-pricing-guide.pdf"
                  className="inline-flex items-center gap-1.5 text-[#8cc8ff] hover:text-white hover:underline transition-colors"
                >
                  <Download className="h-3.5 w-3.5 flex-shrink-0" />
                  <span>Pricing Guide (PDF)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="text-base font-semibold mb-3 text-white">
              Contact Info
            </h3>
            <div className="space-y-2 text-sm text-blue-100">
              <p>
                <span className="block">Address: 5th Block,</span>
                <span className="block">Jayanagar, Bangalore 560041</span>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:info@skillkwiz.com"
                  className="text-[#8cc8ff] hover:text-white hover:underline"
                >
                  info@skillkwiz.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href="tel:+919740377330"
                  className="text-[#8cc8ff] hover:text-white hover:underline"
                >
                  +91-9740377330
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-blue-700/80">
        <div className="max-w-7xl mx-auto px-6 py-3.5 text-xs sm:text-sm text-center text-blue-100">
          Copyright © {year} SkillKwiz. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
