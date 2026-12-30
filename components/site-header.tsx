"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import BrandLogo from "@/components/brand-logo";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/resources", label: "Resources" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header className="w-full fixed top-0 left-0 z-50 px-0 md:px-4">
      <nav
        aria-label="Main navigation"
        className={`mx-auto max-w-5xl rounded-b-2xl md:rounded-b-3xl bg-[#00418d]/95 text-white backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "shadow-xl bg-[#00418d]" : "shadow-md"
        }`}
      >
        <div className="flex h-[68px] items-center justify-between px-4 sm:px-6 gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648] rounded-full"
            aria-label="SkillKwiz Home"
          >
            <BrandLogo variant="header" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative group px-3 lg:px-4 py-2 text-sm lg:text-[15px] font-medium transition-colors rounded-lg ${
                    isActive
                      ? "text-[#f6c648] font-semibold"
                      : "text-white hover:text-[#c3dfff]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-3 right-3 bottom-1 h-0.5 rounded-full bg-gradient-to-r from-[#00a8e8] to-[#f6c648] transition-transform duration-300 origin-left ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
            <Link
              href="/services?mode=signup"
              className="ml-2 rounded-full bg-[#f73e5d] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#e12e4c] transition-colors whitespace-nowrap"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/15 px-4 pb-5 pt-2 bg-[#00418d] rounded-b-2xl shadow-xl animate-fade-in">
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`rounded-lg px-4 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-white/15 text-[#f6c648] font-semibold"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/services?mode=signup"
                onClick={() => setIsMenuOpen(false)}
                className="mt-2 rounded-full bg-[#f73e5d] px-4 py-2.5 text-center text-base font-semibold text-white hover:bg-[#e12e4c] transition-colors"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
