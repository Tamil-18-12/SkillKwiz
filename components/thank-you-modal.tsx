"use client";

import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

interface ThankYouModalProps {
  open: boolean;
  title?: string;
  message: string;
  buttonText?: string;
  onClose: () => void;
}

export default function ThankYouModal({
  open,
  title = "Thank You!",
  message,
  buttonText = "Continue",
  onClose,
}: ThankYouModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thank-you-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-10 w-10 text-green-600" />
        </div>

        <h2
          id="thank-you-modal-title"
          className="mb-2 text-2xl font-bold text-[#042578]"
        >
          {title}
        </h2>
        <p className="mb-6 text-sm leading-relaxed text-gray-600">{message}</p>

        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-full bg-[#00418d] px-6 py-3 text-sm font-semibold text-white hover:bg-[#042578] transition-colors"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
