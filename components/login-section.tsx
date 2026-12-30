"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff, Download } from "lucide-react";
import ThankYouModal from "@/components/thank-you-modal";

type AuthMode = "signin" | "signup" | "forgot";

export default function LoginSection() {
  const [mode, setMode] = useState<AuthMode>("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({
    title: "Thank You!",
    message: "",
  });

  const openThankYou = (title: string, message: string) => {
    setModalContent({ title, message });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (mode === "signin") {
      openThankYou(
        "Welcome Back!",
        `Thank you for signing in as ${email}. This is a frontend preview—visit the Services Portal to explore the full Employee & Employer dashboards.`
      );
    } else if (mode === "signup") {
      openThankYou(
        "Thank You for Signing Up!",
        `Your SkillKwiz account request for ${fullName || email} has been received. You can proceed to the Services Portal to complete your profile.`
      );
      setFullName("");
    } else {
      openThankYou(
        "Reset Link Sent!",
        `If an account exists for ${email}, we've sent password reset instructions to your inbox.`
      );
    }
    setPassword("");
  };

  const handleSocialLogin = (provider: "Google" | "Apple") => {
    openThankYou(
      "Thank You!",
      `${provider} sign-in is simulated in this demo preview. Please use the Services Portal to explore role-based dashboards.`
    );
  };

  return (
    <section id="auth-section" className="py-12 md:py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">
          {/* Left side — Light-themed Skill Assessment Library Illustration */}
          <div className="bg-gradient-to-br from-[#f8fbff] to-[#e9f3ff] p-6 sm:p-8 flex flex-col justify-between items-center text-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-2">
                <span className="text-[#f73e5d]">SKILL </span>
                <span className="text-[#00a8e8]">ASSESSMENT </span>
                <span className="text-[#d49708]">LIBRARY</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 max-w-sm mx-auto">
                Benchmark technical, professional, and soft skills with verified
                assessments and instant percentile reports.
              </p>
            </div>

            <div className="relative w-full max-w-[420px] my-4">
              <Image
                src="/images/skill-assessment-light.svg"
                alt="SkillKwiz light-themed skill assessment dashboard illustration"
                width={640}
                height={480}
                className="w-full h-auto rounded-xl"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
              <a
                href="/downloads/skillkwiz-sample-report.pdf"
                download="skillkwiz-sample-report.pdf"
                className="inline-flex items-center gap-1.5 font-semibold text-[#00418d] hover:text-[#042578] hover:underline"
              >
                <Download className="h-4 w-4" />
                <span>Download Sample Report</span>
              </a>
              <span className="text-gray-300">|</span>
              <Link
                href="/services"
                className="font-semibold text-[#00418d] hover:text-[#042578] hover:underline"
              >
                Open Services Portal →
              </Link>
            </div>
          </div>

          {/* Right side — Sign In / Sign Up / Reset Form */}
          <div className="bg-[#00418d] p-6 sm:p-8 flex flex-col justify-center">
            {/* Mode Toggle Tabs */}
            {mode !== "forgot" && (
              <div className="mb-5 grid grid-cols-2 rounded-lg bg-[#042578]/70 p-1">
                <button
                  type="button"
                  onClick={() => setMode("signin")}
                  className={`rounded-md py-2 text-sm font-semibold transition-all ${
                    mode === "signin"
                      ? "bg-white text-[#042578] shadow-sm"
                      : "text-blue-100 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setMode("signup")}
                  className={`rounded-md py-2 text-sm font-semibold transition-all ${
                    mode === "signup"
                      ? "bg-white text-[#042578] shadow-sm"
                      : "text-blue-100 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>
            )}

            <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">
              {mode === "signin"
                ? "Sign in to SkillKwiz"
                : mode === "signup"
                  ? "Create your SkillKwiz Account"
                  : "Reset Your Password"}
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 mb-5">
              {mode === "signin"
                ? "Access your assessments and verified candidate reports."
                : mode === "signup"
                  ? "Start evaluating and verifying skills in minutes."
                  : "Enter your email address and we'll send a reset link."}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "signup" && (
                <div>
                  <label htmlFor="home-fullname" className="sr-only">
                    Full Name
                  </label>
                  <input
                    id="home-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name"
                    required
                    className="w-full bg-white text-gray-800 px-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  />
                </div>
              )}

              <div>
                <label htmlFor="home-email" className="sr-only">
                  Email
                </label>
                <input
                  id="home-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  required
                  className="w-full bg-white text-gray-800 px-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                />
              </div>

              {mode !== "forgot" && (
                <div className="relative">
                  <label htmlFor="home-password" className="sr-only">
                    Password
                  </label>
                  <input
                    id="home-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    minLength={6}
                    required
                    className="w-full bg-white text-gray-800 px-4 pr-11 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-[#00418d]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              )}

              {mode === "signin" && (
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <label className="flex items-center text-white cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4 w-4 mr-2 rounded accent-[#f73e5d]"
                    />
                    Remember me
                  </label>
                  <button
                    type="button"
                    onClick={() => setMode("forgot")}
                    className="text-[#c3dfff] hover:text-white hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[#f73e5d] text-white py-3 rounded-lg font-semibold text-sm sm:text-base hover:bg-[#e12e4c] transition-colors shadow-md"
              >
                {mode === "signin"
                  ? "Sign In"
                  : mode === "signup"
                    ? "Sign Up"
                    : "Send Reset Link"}
              </button>

              {mode === "forgot" ? (
                <button
                  type="button"
                  onClick={() => setMode("signin")}
                  className="w-full text-center text-sm text-[#c3dfff] hover:text-white hover:underline"
                >
                  ← Back to Sign In
                </button>
              ) : (
                <>
                  <div className="text-center text-white text-xs sm:text-sm pt-1">
                    <p className="mb-3 text-blue-100">— Or continue with —</p>
                    <div className="flex justify-center space-x-4">
                      <button
                        type="button"
                        onClick={() => handleSocialLogin("Google")}
                        aria-label="Continue with Google"
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:scale-105 transition-transform"
                      >
                        <Image
                          src="/images/homepage/google 1.svg"
                          alt="Google"
                          width={20}
                          height={20}
                          className="h-5 w-5"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSocialLogin("Apple")}
                        aria-label="Continue with Apple"
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:scale-105 transition-transform"
                      >
                        <Image
                          src="/images/homepage/Vector.svg"
                          alt="Apple"
                          width={16}
                          height={20}
                          className="h-5 w-4"
                        />
                      </button>
                    </div>
                  </div>
                  <p className="text-center text-xs sm:text-sm text-blue-100 pt-1">
                    {mode === "signin" ? (
                      <>
                        Don&apos;t have an account?{" "}
                        <button
                          type="button"
                          onClick={() => setMode("signup")}
                          className="font-semibold text-[#f6c648] hover:underline"
                        >
                          Sign Up
                        </button>
                      </>
                    ) : (
                      <>
                        Already have an account?{" "}
                        <button
                          type="button"
                          onClick={() => setMode("signin")}
                          className="font-semibold text-[#f6c648] hover:underline"
                        >
                          Sign In
                        </button>
                      </>
                    )}
                  </p>
                </>
              )}
            </form>
          </div>
        </div>
      </div>

      <ThankYouModal
        open={modalOpen}
        title={modalContent.title}
        message={modalContent.message}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
}
