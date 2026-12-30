"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { ChevronLeft, LogOut } from "lucide-react";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";
import ThankYouModal from "@/components/thank-you-modal";

function ServicesPortalContent() {
  const searchParams = useSearchParams();
  const initialMode =
    searchParams.get("mode") === "signup" ? "signup" : "login";

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<"employer" | "employee" | null>(
    null
  );
  const [authMode, setAuthMode] = useState<"login" | "signup">(initialMode);

  const [employeeRegistrationSuccess, setEmployeeRegistrationSuccess] =
    useState(false);
  const [employerRegistrationSuccess, setEmployerRegistrationSuccess] =
    useState(false);

  const [employeeScreen, setEmployeeScreen] = useState<
    "registration" | "assessment"
  >("registration");
  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("registration");

  const [thankYou, setThankYou] = useState<{
    open: boolean;
    title: string;
    message: string;
  }>({ open: false, title: "Thank You!", message: "" });

  useEffect(() => {
    if (searchParams.get("mode") === "signup") {
      setAuthMode("signup");
    }
  }, [searchParams]);

  const handleLogin = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setUserType(type);
    if (type === "employer") {
      setEmployerScreen("registration");
    } else {
      setEmployeeScreen("registration");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType(null);
    setEmployeeRegistrationSuccess(false);
    setEmployerRegistrationSuccess(false);
    setEmployeeScreen("registration");
    setEmployerScreen("registration");
  };

  const handleEmployeeRegistrationComplete = () => {
    setEmployeeRegistrationSuccess(true);
    setThankYou({
      open: true,
      title: "Thank You for Registering!",
      message:
        "Your employee registration has been submitted successfully. Click Continue to schedule your skill assessment.",
    });
  };

  const handleEmployerRegistrationComplete = () => {
    setEmployerRegistrationSuccess(true);
    setThankYou({
      open: true,
      title: "Thank You for Registering!",
      message:
        "Your employer account has been created successfully. You can now access your profile, assessment requests, and candidate reports.",
    });
  };

  return (
    <div className="min-h-screen bg-[#050e2d] relative overflow-x-hidden pt-[88px] pb-12">
      {/* Background image (fixed broken /images/background.png reference) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/servicespage/services-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-90"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#050e2d]/45" />
      </div>

      <div className="relative z-10 container mx-auto px-4 max-w-5xl">
        {!isLoggedIn ? (
          <div className="bg-gradient-to-br from-[#2d4073]/95 to-[#4f6493]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl max-w-md mx-auto border border-white/15">
            <LoginForm onLogin={handleLogin} initialMode={authMode} />
          </div>
        ) : (
          <>
            {/* Top Bar Controls */}
            <div className="flex items-center justify-between mb-4">
              <div>
                {userType === "employee" && employeeScreen === "assessment" && (
                  <button
                    type="button"
                    onClick={() => setEmployeeScreen("registration")}
                    className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-sm text-white hover:bg-white/25 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white hover:bg-white/25 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>

            {userType === "employee" ? (
              <div className="bg-gradient-to-br from-[#2d4073]/95 to-[#4f6493]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl border border-white/15">
                {employeeRegistrationSuccess ? (
                  <SuccessMessage
                    title="Registration Successful!"
                    message="Your employee account has been created successfully. You can now proceed to schedule your assessment."
                    buttonText="Continue to Assessment"
                    onContinue={() => {
                      setEmployeeRegistrationSuccess(false);
                      setEmployeeScreen("assessment");
                    }}
                  />
                ) : employeeScreen === "registration" ? (
                  <EmployeeRegistration
                    onNext={handleEmployeeRegistrationComplete}
                  />
                ) : (
                  <ScheduleAssessment />
                )}
              </div>
            ) : (
              <>
                {employerRegistrationSuccess ? (
                  <div className="bg-gradient-to-br from-[#2d4073]/95 to-[#4f6493]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl border border-white/15">
                    <SuccessMessage
                      title="Registration Successful!"
                      message="Your employer account has been created successfully. You can now access all employer features."
                      buttonText="Continue to Profile"
                      onContinue={() => {
                        setEmployerRegistrationSuccess(false);
                        setEmployerScreen("profile");
                      }}
                    />
                  </div>
                ) : employerScreen === "registration" ? (
                  <div className="bg-gradient-to-br from-[#2d4073]/95 to-[#4f6493]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl border border-white/15">
                    <EmployerRegistration
                      onSubmit={handleEmployerRegistrationComplete}
                    />
                  </div>
                ) : (
                  <>
                    {/* Employer Navigation Tabs */}
                    <div className="bg-white/20 backdrop-blur-md rounded-xl p-1 mb-4">
                      <div className="grid grid-cols-3 gap-1">
                        <button
                          type="button"
                          onClick={() => setEmployerScreen("profile")}
                          className={`py-2.5 px-2 sm:px-4 text-center text-xs sm:text-sm md:text-base text-white font-semibold rounded-lg transition-colors ${
                            employerScreen === "profile"
                              ? "bg-[#00418d] shadow"
                              : "hover:bg-white/10"
                          }`}
                        >
                          Profile
                        </button>
                        <button
                          type="button"
                          onClick={() => setEmployerScreen("assessment")}
                          className={`py-2.5 px-2 sm:px-4 text-center text-xs sm:text-sm md:text-base text-white font-semibold rounded-lg transition-colors ${
                            employerScreen === "assessment"
                              ? "bg-[#00418d] shadow"
                              : "hover:bg-white/10"
                          }`}
                        >
                          Assessment Request
                        </button>
                        <button
                          type="button"
                          onClick={() => setEmployerScreen("candidates")}
                          className={`py-2.5 px-2 sm:px-4 text-center text-xs sm:text-sm md:text-base text-white font-semibold rounded-lg transition-colors ${
                            employerScreen === "candidates"
                              ? "bg-[#00418d] shadow"
                              : "hover:bg-white/10"
                          }`}
                        >
                          Candidate List
                        </button>
                      </div>
                    </div>

                    {/* Employer Content */}
                    <div className="bg-gradient-to-br from-[#2d4073]/95 to-[#4f6493]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl border border-white/15">
                      {employerScreen === "profile" && <EmployerProfile />}
                      {employerScreen === "assessment" && (
                        <EmployerAssessmentRequest />
                      )}
                      {employerScreen === "candidates" && (
                        <EmployerCandidateList />
                      )}
                    </div>
                  </>
                )}
              </>
            )}
          </>
        )}
      </div>

      <ThankYouModal
        open={thankYou.open}
        title={thankYou.title}
        message={thankYou.message}
        onClose={() => setThankYou((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050e2d] pt-[120px] text-center text-white">
          Loading SkillKwiz Portal...
        </div>
      }
    >
      <ServicesPortalContent />
    </Suspense>
  );
}
