"use client";

import { useEffect, useRef, useState } from "react";
import { privateLabelSection } from "@/data/site";

const DECK_POSES = [
  { rotate: -7.5, y: 14, scale: 0.92, z: 10 },
  { rotate: -2.5, y: 3, scale: 0.97, z: 30 },
  { rotate: 2.5, y: 5, scale: 0.96, z: 40 },
  { rotate: 7.5, y: 14, scale: 0.92, z: 20 },
];

function easeOutQuart(t: number) {
  return 1 - Math.pow(1 - t, 4);
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

export function PrivateLabelShowcase() {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [spreadDone, setSpreadDone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resetInline = () => {
      cardRefs.current.forEach((card) => {
        if (card) {
          card.style.transform = "";
          card.style.zIndex = "";
        }
      });
      contentRefs.current.forEach((content) => {
        if (content) {
          content.style.opacity = "";
          content.style.transform = "";
        }
      });
    };

    if (prefersReduced) {
      resetInline();
      const t = window.setTimeout(() => setSpreadDone(true), 0);
      return () => window.clearTimeout(t);
    }

    let rafId = 0;
    let running = true;
    let smooth = 0;
    let initialized = false;
    let stepPx = 280;

    const measure = () => {
      const grid = gridRef.current;
      if (!grid) return;
      const styles = window.getComputedStyle(grid);
      const gap = parseFloat(styles.columnGap || "24") || 24;
      const colW = (grid.offsetWidth - gap * 3) / 4;
      stepPx = colW + gap;
    };

    const applyProgress = (p: number) => {
      const isDesktop = window.innerWidth >= 1024;
      const count = privateLabelSection.categories.length;
      const centerIdx = (count - 1) / 2;

      if (!isDesktop) {
        const vh = window.innerHeight;
        for (let i = 0; i < count; i++) {
          const card = cardRefs.current[i];
          const content = contentRefs.current[i];
          if (!card) continue;

          const rect = card.getBoundingClientRect();
          const startY = vh * 0.96;
          const endY = vh * 0.58;
          const localT = clamp01((startY - rect.top) / Math.max(1, startY - endY));
          const eased = easeOutQuart(localT);
          const remain = 1 - eased;

          const dy = 28 * remain;
          const scl = 1 - 0.05 * remain;
          const rot = (i % 2 === 0 ? -1.5 : 1.5) * remain;

          card.style.transform = `translate3d(0, ${dy.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scl.toFixed(4)})`;
          card.style.zIndex = "";

          if (content) {
            const contentT = clamp01((localT - 0.1) / 0.65);
            const contentEased = easeOutQuart(contentT);
            content.style.opacity = contentEased.toFixed(3);
            content.style.transform = `translate3d(0, ${((1 - contentEased) * 14).toFixed(2)}px, 0)`;
          }
        }
        return;
      }

      for (let i = 0; i < count; i++) {
        const card = cardRefs.current[i];
        const content = contentRefs.current[i];
        const pose = DECK_POSES[i] ?? { rotate: 0, y: 0, scale: 1, z: 10 };

        // Subtle symmetric wave: center cards lead slightly, outer cards glide cleanly outward
        const distFromCenter = Math.abs(i - centerIdx);
        const delay = distFromCenter > 1 ? 0.04 : 0;
        const localT = clamp01((p - delay) / (1 - delay));
        const eased = easeOutQuart(localT);
        const remain = 1 - eased;

        if (card) {
          const dx = (centerIdx - i) * stepPx * remain;
          const dy = pose.y * remain;
          const rot = pose.rotate * remain;
          const scl = 1 - (1 - pose.scale) * remain;

          card.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scl.toFixed(4)})`;
          card.style.zIndex = eased > 0.98 ? "auto" : String(pose.z);
        }

        if (content) {
          // Captions reveal smoothly and early as the cards open up
          const contentT = clamp01((localT - 0.14) / 0.58);
          const contentEased = easeOutQuart(contentT);
          content.style.opacity = contentEased.toFixed(3);
          content.style.transform = `translate3d(0, ${((1 - contentEased) * 12).toFixed(2)}px, 0)`;
        }
      }
    };

    const tick = () => {
      if (!running) return;
      const grid = gridRef.current;

      if (window.innerWidth < 1024) {
        applyProgress(1);
        setSpreadDone((prev) => (prev ? prev : true));
        rafId = 0;
        return;
      }

      if (grid) {
        const rect = grid.getBoundingClientRect();
        const vh = window.innerHeight;
        // Start immediately as the cards enter the lower viewport (94% down)
        // Finish cleanly when the top of the cards settles near upper-middle (26% down)
        const startY = vh * 0.94;
        const endY = vh * 0.26;
        const target = clamp01((startY - rect.top) / Math.max(1, startY - endY));

        if (!initialized) {
          smooth = target;
          initialized = true;
        } else {
          // Responsive, silk-smooth exponential easing
          smooth += (target - smooth) * 0.16;
          if (Math.abs(target - smooth) < 0.0005) {
            smooth = target;
          }
        }

        applyProgress(smooth);

        const done = smooth >= 0.96;
        setSpreadDone((prev) => (prev === done ? prev : done));

        if (Math.abs(target - smooth) >= 0.0005) {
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

    const handleResize = () => {
      measure();
      kick();
    };

    measure();
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section
      id="private-label"
      className="relative bg-white border-t border-gray-200/70 py-14 sm:py-20 lg:py-28 overflow-x-clip scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 lg:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f58634] mb-3">
            {privateLabelSection.eyebrow}
          </p>
          <h2 className="text-[26px] sm:text-4xl font-extrabold text-[#2f3241] tracking-tight leading-[1.15] mb-4">
            {privateLabelSection.title}
          </h2>
          <div className="w-14 h-[3px] bg-[#f58634] mx-auto mb-4" />
          <p className="text-[15px] sm:text-base text-[#5c6070] leading-relaxed">
            {privateLabelSection.subtitle}
          </p>
        </div>

        {/* 4-Card Spread Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 relative"
        >
          {privateLabelSection.categories.map((cat, idx) => (
            <div
              key={cat.title}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="will-change-transform origin-bottom"
            >
                  <a
                    href={cat.href}
                    className={`group relative block rounded-2xl overflow-hidden bg-[#2f3241] aspect-[4/5] sm:aspect-[3/4] shadow-[0_22px_48px_-18px_rgba(47,50,65,0.34)] ring-1 ring-black/5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.99] lg:active:scale-100 ${
                      spreadDone
                        ? "lg:hover:-translate-y-2 lg:hover:shadow-[0_30px_58px_-18px_rgba(47,50,65,0.44)] lg:hover:ring-[#f58634]/75"
                        : ""
                    }`}
                  >
                {/* Upgraded Lifestyle Category Photo */}
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />

                {/* Clean bottom scrim for crisp white typography */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#161922]/90 via-[#161922]/30 to-transparent"
                />

                {/* Card Content */}
                <div
                  ref={(el) => {
                    contentRefs.current[idx] = el;
                  }}
                  className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white will-change-transform"
                >
                  <span
                    aria-hidden="true"
                    className="block w-8 h-[2px] bg-[#f58634] mb-3 transition-all duration-300 group-hover:w-14"
                  />
                  <h3 className="text-lg sm:text-xl font-extrabold leading-snug tracking-tight mb-2">
                    {cat.title}
                  </h3>
                  <p className="text-[13px] text-white/85 leading-relaxed mb-4">
                    {cat.summary}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#f58634] group-hover:text-white transition-colors">
                    <span>Explore Category</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
