"use client";

import { useEffect, useRef, useState } from "react";
import { processContent } from "@/data/site";

export function ProcessTimeline() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeSteps, setActiveSteps] = useState<boolean[]>(() =>
    processContent.steps.map(() => false)
  );
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const t = window.setTimeout(() => {
        setActiveSteps(processContent.steps.map(() => true));
        setCurrentStep(processContent.steps.length - 1);
        setCompleted(true);
        if (fillRef.current) fillRef.current.style.transform = "scaleY(1)";
        if (dotRef.current && trackRef.current) {
          dotRef.current.style.transform = `translate3d(-50%, ${trackRef.current.offsetHeight}px, 0)`;
        }
      }, 0);
      return () => window.clearTimeout(t);
    }

    let rafId = 0;
    let running = true;
    let smoothProgress = 0; // 0..1 lerped smoothly for buttery inertia
    let hasInitialized = false;

    const tick = () => {
      if (!running) return;
      const track = trackRef.current;
      const fill = fillRef.current;
      const dot = dotRef.current;

      if (track && fill && dot) {
        const trackRect = track.getBoundingClientRect();
        const totalH = track.offsetHeight;
        // Reading focal point around 78% down the viewport so cards appear immediately without empty space
        const triggerY = window.innerHeight * 0.78;
        const target =
          totalH > 0
            ? Math.max(0, Math.min(1, (triggerY - trackRect.top) / totalH))
            : 0;

        if (!hasInitialized) {
          smoothProgress = target;
          hasInitialized = true;
        } else {
          smoothProgress += (target - smoothProgress) * 0.14;
          if (Math.abs(target - smoothProgress) < 0.0005) {
            smoothProgress = target;
          }
        }

        const currentY = smoothProgress * totalH;

        // GPU-composited transforms: zero layout reflows, 60-120fps smooth
        fill.style.transform = `scaleY(${smoothProgress})`;
        dot.style.transform = `translate3d(-50%, ${currentY}px, 0)`;

        // Hide dot cleanly at very start when above section, show once entering
        dot.style.opacity = smoothProgress > 0.002 ? "1" : "0";

        let lastActive = -1;
        const nextActive = processContent.steps.map((_, idx) => {
          const node = nodeRefs.current[idx];
          if (!node) return false;
          const nodeRect = node.getBoundingClientRect();
          const nodeOffset =
            nodeRect.top + nodeRect.height / 2 - trackRect.top;
          const reached = currentY >= nodeOffset - 10;
          if (reached) lastActive = idx;
          return reached;
        });

        setActiveSteps((prev) =>
          prev.length === nextActive.length &&
          prev.every((v, i) => v === nextActive[i])
            ? prev
            : nextActive
        );
        setCurrentStep((prev) => (prev === lastActive ? prev : lastActive));
        setCompleted((prev) => {
          const isDone = smoothProgress >= 0.96;
          return prev === isDone ? prev : isDone;
        });

        if (Math.abs(target - smoothProgress) >= 0.0005) {
          rafId = requestAnimationFrame(tick);
          return;
        }
      }

      rafId = 0;
    };

    const kick = () => {
      if (!rafId && running) {
        rafId = requestAnimationFrame(tick);
      }
    };

    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick, { passive: true });

    return () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, []);

  return (
    <section
      id="process"
      className="relative py-12 sm:py-14 lg:py-16 bg-gradient-to-b from-[#fdf9f4] via-[#faf6f0] to-[#fdfaf5] overflow-hidden scroll-mt-16 sm:scroll-mt-20"
    >
      {/* Light warm ambient glow orbs matching the orange/green timeline accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[820px] h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,134,52,0.12),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[28%] -left-24 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle_at_center,rgba(245,134,52,0.11),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[52%] -right-24 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(41,178,70,0.08),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-[18%] w-[480px] h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,176,102,0.12),transparent_70%)]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#2f3241] tracking-tight mb-3">
            {processContent.title}
          </h2>
          <div className="w-14 h-[3px] bg-[#f58634] mx-auto mb-4" />
          <p className="text-[15px] sm:text-base text-[#6c7080] leading-relaxed">
            {processContent.subtitle}
          </p>
        </div>

        {/* Flowchart Timeline */}
        <div ref={timelineRef} className="relative py-4">
          {/* Track Container (exact start-to-end height for progress bar & dot) */}
          <div
            ref={trackRef}
            aria-hidden="true"
            className="absolute left-[18px] md:left-1/2 -translate-x-1/2 top-3 bottom-3 w-[3px] pointer-events-none"
          >
            {/* Unfilled base rail */}
            <div className="absolute inset-0 bg-gray-200/90 rounded-full" />

            {/* Smooth GPU-scaled gradient progress rail */}
            <div
              ref={fillRef}
              style={{
                transform: "scaleY(0)",
                transformOrigin: "top center",
                background:
                  "linear-gradient(to bottom, #ce792f 0%, #29b246 42%, #0d5c4c 72%, #ce792f 100%)",
              }}
              className="absolute inset-0 rounded-full will-change-transform"
            />

            {/* Traveling luminous dot */}
            <div
              ref={dotRef}
              style={{
                transform: "translate3d(-50%, 0px, 0)",
                opacity: 0,
              }}
              className="absolute top-0 left-1/2 -mt-2.5 z-30 will-change-transform transition-opacity duration-300"
            >
              <span className="relative flex items-center justify-center w-5 h-5">
                <span className="absolute inset-0 rounded-full bg-[#f58634]/35 animate-ping" />
                <span className="relative w-3.5 h-3.5 rounded-full bg-white border-[3px] border-[#f58634] shadow-[0_0_16px_rgba(245,134,52,0.7)]" />
              </span>
            </div>
          </div>

          {/* Top Anchor Cap */}
          <div
            aria-hidden="true"
            className="absolute left-[18px] md:left-1/2 -translate-x-1/2 top-1 w-4 h-4 rounded-full bg-white border-[3px] border-[#ce792f] shadow-sm z-20"
          />

          {/* Bottom Anchor Cap (lights up when complete) */}
          <div
            aria-hidden="true"
            className={`absolute left-[18px] md:left-1/2 -translate-x-1/2 bottom-1 w-4 h-4 rounded-full border-[3px] shadow-sm z-20 transition-all duration-500 ${
              completed
                ? "bg-[#29b246] border-white ring-4 ring-[#29b246]/25 scale-125"
                : "bg-white border-gray-300 scale-100"
            }`}
          />

          {/* Steps */}
          <div className="space-y-6 md:-space-y-6 py-2">
            {processContent.steps.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const isActive = activeSteps[idx];
              const isCurrent = currentStep === idx;

              return (
                <div
                  key={item.step}
                  className="relative flex items-center min-h-[125px] md:min-h-[145px]"
                >
                  {/* Horizontal Connector Line (links node to card edge) */}
                  <div
                    aria-hidden="true"
                    style={{ backgroundColor: isActive ? item.accent : "#e5e7eb" }}
                    className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-[2px] z-10 origin-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isLeft
                        ? "right-[calc(50%+24px)] w-8"
                        : "left-[calc(50%+24px)] w-8"
                    } ${isActive ? "scale-x-100 opacity-90" : "scale-x-0 opacity-0"}`}
                  />

                  {/* Center Station Node */}
                  <div
                    ref={(el) => {
                      nodeRefs.current[idx] = el;
                    }}
                    className="absolute left-[18px] md:left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-20"
                  >
                    {/* Soft halo ring on the currently active station */}
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: item.accent }}
                      className={`absolute -inset-2 rounded-full transition-all duration-500 ${
                        isCurrent
                          ? "opacity-25 scale-110 animate-pulse"
                          : "opacity-0 scale-75"
                      }`}
                    />
                    <div
                      style={{
                        backgroundColor: isActive ? item.accent : "#f3f4f6",
                        borderColor: isActive ? "#ffffff" : "#d1d5db",
                        boxShadow: isActive
                          ? `0 8px 22px -6px ${item.accent}99`
                          : "0 2px 6px rgba(0,0,0,0.06)",
                      }}
                      className={`relative w-9 h-9 md:w-11 md:h-11 rounded-full border-[3px] flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                        isActive
                          ? "text-white scale-110"
                          : "text-gray-400 scale-90"
                      }`}
                    >
                      <StepIcon index={idx} />
                    </div>
                  </div>

                  {/* Card Side Container */}
                  <div
                    className={`w-full pl-12 md:pl-0 md:w-[calc(50%-56px)] ${
                      isLeft ? "md:mr-auto" : "md:ml-auto"
                    }`}
                  >
                    <article
                      style={{
                        transitionDelay: isActive ? "60ms" : "0ms",
                      }}
                      className={`group relative bg-white rounded-xl border border-gray-100/90 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? "opacity-100 translate-x-0 translate-y-0 scale-100 blur-0 shadow-[0_14px_40px_-14px_rgba(47,50,65,0.16)] hover:-translate-y-1 hover:shadow-[0_22px_48px_-14px_rgba(47,50,65,0.22)]"
                          : isLeft
                            ? "opacity-0 translate-x-5 md:-translate-x-12 translate-y-2 scale-[0.96] blur-[2px] pointer-events-none"
                            : "opacity-0 translate-x-5 md:translate-x-12 translate-y-2 scale-[0.96] blur-[2px] pointer-events-none"
                      }`}
                    >
                      {/* Colored Accent Bar at top of card */}
                      <div
                        style={{
                          background: `linear-gradient(90deg, ${item.accent}, ${item.accent}dd)`,
                        }}
                        className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-t-xl flex items-center justify-between"
                      >
                        <span className="text-xs font-bold uppercase tracking-[0.16em] text-white">
                          {item.badge}
                        </span>
                        <span className="w-2 h-2 rounded-full bg-white/75" />
                      </div>

                      {/* Razor-aligned pointer diamond facing the center node */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rotate-45 -left-[7px] border-l border-b border-gray-100 ${
                          isLeft
                            ? "md:left-auto md:-right-[7px] md:border-l-0 md:border-b-0 md:border-r md:border-t"
                            : "md:-left-[7px]"
                        }`}
                      />

                      {/* Card Content */}
                      <div className="relative p-4 sm:p-6 overflow-hidden rounded-b-xl">
                        {/* Subtle decorative step watermark */}
                        <span
                          aria-hidden="true"
                          style={{ color: item.accent }}
                          className="pointer-events-none select-none absolute -bottom-3 sm:-bottom-4 right-2.5 sm:right-3 text-5xl sm:text-7xl font-black opacity-[0.06] leading-none font-[family-name:var(--font-heading)]"
                        >
                          {item.step}
                        </span>

                        <h3
                          style={{ color: item.accent }}
                          className="relative text-lg sm:text-xl font-extrabold mb-2 sm:mb-2.5 tracking-tight"
                        >
                          {item.title}
                        </h3>
                        <p className="relative text-[14px] sm:text-[15px] text-[#5c6070] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.1}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
        />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.1}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.1}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    );
  }
  return (
    <svg
      className="w-5 h-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
