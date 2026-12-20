"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/data/site";

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 1200;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function StatsStrip() {
  return (
    <section className="bg-gradient-to-r from-[#f58634] via-[#ee7c28] to-[#f58634] text-white py-10 sm:py-14 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/20 text-center">
          {stats.map((stat, idx) => {
            const mobileBorders = [
              "border-r border-b border-white/15 lg:border-r-0 lg:border-b-0",
              "border-b border-white/15 lg:border-b-0",
              "border-r border-white/15 lg:border-r-0",
              "",
            ][idx];

            return (
              <div
                key={stat.label}
                className={`px-3 sm:px-6 py-5 sm:py-6 lg:py-0 space-y-1.5 sm:space-y-2 ${mobileBorders}`}
              >
                <div className="text-[32px] sm:text-[46px] font-extrabold font-[family-name:var(--font-heading)] tracking-tight leading-none tabular-nums">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.08em] sm:tracking-[0.12em] text-white/90 leading-snug">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
