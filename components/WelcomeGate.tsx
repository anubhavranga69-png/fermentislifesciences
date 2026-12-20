"use client";

import { useEffect, useState } from "react";
import { IntroSplash } from "@/components/IntroSplash";

export function WelcomeGate() {
  const [exiting, setExiting] = useState(false);
  const [entered, setEntered] = useState(false);
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    if (entered) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [entered]);

  const handleEnter = () => {
    setShowSplash(true);
    setExiting(true);
    window.setTimeout(() => {
      setEntered(true);
    }, 380);
  };

  return (
    <>
      {showSplash && <IntroSplash />}
      {!entered && (
      <div
      role="dialog"
      aria-modal="true"
      aria-label="Fermentis Life Sciences homepage redesign welcome screen"
      className={`fixed inset-0 z-[200] flex items-center justify-center p-5 sm:p-8 bg-[#181b25] transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? "opacity-0 scale-[1.02] pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      {/* Subtle warm ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(245,134,52,0.18),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle_at_center,rgba(245,134,52,0.12),transparent_68%)]"
      />

      <div
        className={`relative w-full max-w-lg rounded-2xl border border-white/10 bg-[#232634]/90 backdrop-blur-md p-7 sm:p-10 text-center shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)] transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          exiting ? "translate-y-3 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <div className="inline-flex items-center justify-center bg-white rounded-lg px-3 py-2 mb-6 shadow-md">
          <img
            src="/images/logo-white-bg.png"
            alt="Fermentis Life Sciences"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </div>

        <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#f58634] mb-3">
          Preview Concept
        </p>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight tracking-tight mb-4 font-[family-name:var(--font-heading)]">
          New Fermentis Life Sciences Homepage Redesign by{" "}
          <span className="text-[#f58634]">ANUBHAV</span>
        </h1>

        <div className="w-12 h-[3px] bg-[#f58634] mx-auto mb-5 rounded-full" />

        <p className="text-sm text-white/75 leading-relaxed mb-6 max-w-sm mx-auto">
          Note: This is only a homepage redesign created to showcase my skills.
          For the best viewing experience, please open it on a laptop or PC
          screen.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8 text-sm">
          <a
            href="tel:7082459064"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/90 hover:text-white transition-colors font-medium"
          >
            <svg
              className="w-4 h-4 text-[#f58634] shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            <span>7082459064</span>
          </a>

          <a
            href="mailto:anubhavranga69@gmail.com"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/90 hover:text-white transition-colors font-medium"
          >
            <svg
              className="w-4 h-4 text-[#f58634] shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            <span className="truncate">anubhavranga69@gmail.com</span>
          </a>
        </div>

        <button
          type="button"
          onClick={handleEnter}
          className="group inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-3.5 min-h-[48px] bg-[#f58634] hover:bg-[#ce792f] text-white font-bold text-xs sm:text-sm uppercase tracking-[0.14em] rounded-lg transition-all shadow-lg shadow-[#f58634]/25 cursor-pointer active:scale-[0.98]"
        >
          <span>Enter Homepage</span>
          <svg
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </button>
      </div>
    </div>
      )}
    </>
  );
}
