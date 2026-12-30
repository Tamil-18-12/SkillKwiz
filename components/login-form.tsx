"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import ThankYouModal from "@/components/thank-you-modal";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
  initialMode?: "login" | "signup";
}

export default function LoginForm({
  onLogin,
  initialMode = "login",
}: LoginFormProps) {
  const [mode, setMode] = useState<"login" | "signup" | "forgot">(initialMode);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [thankYouOpen, setThankYouOpen] = useState(false);
  const [thankYouMessage, setThankYouMessage] = useState("");

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "forgot") {
      setThankYouMessage(
        `If an account exists for ${email}, password reset instructions have been sent to your email.`
      );
      setThankYouOpen(true);
      return;
    }
    onLogin(userType);
  };

  return (
    <div className="text-white">
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-1.5">
        {mode === "login"
          ? "Login"
          : mode === "signup"
            ? "Sign Up"
            : "Reset Password"}
      </h1>
      <p className="text-center text-sm text-blue-100 mb-6">
        {mode === "login"
          ? "Sign in to access your SkillKwiz account"
          : mode === "signup"
            ? "Create your SkillKwiz account to get started"
            : "Enter your registered email to receive a reset link"}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode !== "forgot" && (
          <div className="grid grid-cols-2 gap-3 mb-2">
            <button
              type="button"
              onClick={() => setUserType("employee")}
              className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold text-white transition-all ${
                userType === "employee"
                  ? "bg-gradient-to-r from-[#0077cc] to-[#00418d] ring-2 ring-[#f6c648]"
                  : "bg-white/15 hover:bg-white/25"
              }`}
            >
              <User className="h-4 w-4" />
              <span>Employee</span>
            </button>
            <button
              type="button"
              onClick={() => setUserType("employer")}
              className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold text-white transition-all ${
                userType === "employer"
                  ? "bg-gradient-to-r from-[#0077cc] to-[#00418d] ring-2 ring-[#f6c648]"
                  : "bg-white/15 hover:bg-white/25"
              }`}
            >
              <User className="h-4 w-4" />
              <span>Employer</span>
            </button>
          </div>
        )}

        {mode === "signup" && (
          <div>
            <label htmlFor="portal-fullname" className="block text-sm mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <User className="w-4 h-4 text-gray-400" />
              </div>
              <input
                id="portal-fullname"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full bg-[#1f2937] rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                required
              />
            </div>
          </div>
        )}

        <div>
          <label htmlFor="portal-email" className="block text-sm mb-1.5">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-4 h-4 text-gray-400" />
            </div>
            <input
              id="portal-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#1f2937] rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              required
            />
          </div>
        </div>

        {mode !== "forgot" && (
          <div>
            <label htmlFor="portal-password" className="block text-sm mb-1.5">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Lock className="w-4 h-4 text-gray-400" />
              </div>
              <input
                id="portal-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-[#1f2937] rounded-lg pl-10 pr-10 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                minLength={6}
                required
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-white"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        )}

        {mode === "login" && (
          <div className="text-right">
            <button
              type="button"
              onClick={() => setMode("forgot")}
              className="text-[#8cc8ff] hover:text-white hover:underline text-xs sm:text-sm"
            >
              Forgot Password?
            </button>
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-[#f73e5d] text-white hover:bg-[#e12e4c] font-semibold text-sm sm:text-base transition-colors shadow-md"
        >
          {mode === "login"
            ? "Login"
            : mode === "signup"
              ? "Create Account"
              : "Send Reset Link"}
        </button>

        <div className="text-center text-xs sm:text-sm pt-1">
          {mode === "forgot" ? (
            <button
              type="button"
              onClick={() => setMode("login")}
              className="text-[#8cc8ff] hover:text-white hover:underline"
            >
              ← Back to Login
            </button>
          ) : mode === "login" ? (
            <p className="text-blue-100">
              Don&apos;t have an account?{" "}
              <button
                type="button"
                onClick={() => setMode("signup")}
                className="font-semibold text-[#f6c648] hover:underline"
              >
                Sign Up
              </button>
            </p>
          ) : (
            <p className="text-blue-100">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setMode("login")}
                className="font-semibold text-[#f6c648] hover:underline"
              >
                Login
              </button>
            </p>
          )}
        </div>
      </form>

      <ThankYouModal
        open={thankYouOpen}
        title="Reset Link Sent!"
        message={thankYouMessage}
        onClose={() => {
          setThankYouOpen(false);
          setMode("login");
        }}
      />
    </div>
  );
}
