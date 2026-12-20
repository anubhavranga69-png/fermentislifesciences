"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";

type Phase = "center" | "moving" | "done";

export function IntroSplash() {
  const [phase, setPhase] = useState<Phase>("center");
  const [targetTransform, setTargetTransform] = useState<string>(
    "translate3d(0px, 0px, 0px) scale(1)"
  );
  const logoRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const t = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(t);
    }

    const holdTimer = window.setTimeout(() => {
      const target = document.getElementById("navbar-logo");
      const source = logoRef.current;

      if (target && source) {
        const s = source.getBoundingClientRect();
        const t = target.getBoundingClientRect();

        const dx = t.left + t.width / 2 - (s.left + s.width / 2);
        const dy = t.top + t.height / 2 - (s.top + s.height / 2);
        const scale = s.height > 0 ? t.height / s.height : 0.5;

        setTargetTransform(
          `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0px) scale(${scale.toFixed(4)})`
        );
      } else {
        setTargetTransform("translate3d(-38vw, -40vh, 0px) scale(0.45)");
      }

      setPhase("moving");
    }, 320);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 920);

    return () => {
      window.clearTimeout(holdTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`intro-splash-failsafe fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === "moving" ? "pointer-events-none" : ""
      }`}
    >
      {/* White fullscreen backdrop that fades away as the logo travels */}
      <div
        className={`absolute inset-0 bg-white transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          phase === "moving" ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Flying logo transitioning seamlessly to the navbar logo position */}
      <img
        ref={logoRef}
        src="/images/logo-white-bg.png"
        alt={siteConfig.name}
        style={{
          transform:
            phase === "moving"
              ? targetTransform
              : "translate3d(0px, 0px, 0px) scale(1)",
          transition:
            phase === "moving"
              ? "transform 560ms cubic-bezier(0.22, 1, 0.36, 1)"
              : "none",
          willChange: "transform",
        }}
        className="relative h-20 sm:h-28 max-w-[75vw] w-auto object-contain select-none"
      />
    </div>
  );
}
