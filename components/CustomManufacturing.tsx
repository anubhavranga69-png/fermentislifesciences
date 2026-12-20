"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { manufacturingSection, type DosageForm } from "@/data/site";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function ManufacturingRow({
  item,
  index,
}: {
  item: DosageForm;
  index: number;
}) {
  const rowRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [visible, setVisible] = useState(false);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const isReversed = index % 2 === 1;
  const isTinted = index % 2 === 1;
  const numStr = String(index + 1).padStart(2, "0");

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setVisible(true);
          videoRef.current?.play().catch(() => {
            // Autoplay blocked; user can press play
          });
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={rowRef}
      id={item.id}
      className={`relative overflow-hidden scroll-mt-16 sm:scroll-mt-20 border-b border-gray-200/75 ${
        isTinted ? "bg-[#fafafa]" : "bg-white"
      }`}
    >
      {/* Clearly visible matching background photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.42] scale-[1.02]"
        style={{ backgroundImage: `url('${item.image}')` }}
      />
      {/* Even soft wash on phone/tablet (stacked), directional scrim on laptop (side-by-side) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isReversed
            ? isTinted
              ? "bg-[#fafafa]/68 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#fafafa]/78 lg:via-[#fafafa]/58 lg:to-[#fafafa]/20"
              : "bg-white/68 lg:bg-transparent lg:bg-gradient-to-r lg:from-white/78 lg:via-white/58 lg:to-white/20"
            : isTinted
              ? "bg-[#fafafa]/68 lg:bg-transparent lg:bg-gradient-to-l lg:from-[#fafafa]/78 lg:via-[#fafafa]/58 lg:to-[#fafafa]/20"
              : "bg-white/68 lg:bg-transparent lg:bg-gradient-to-l lg:from-white/78 lg:via-white/58 lg:to-white/20"
        }`}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-16 items-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          {/* Video Column */}
          <div
            className={`lg:col-span-6 ${
              isReversed ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <div
              className="rounded-lg overflow-hidden bg-[#2f3241] bg-cover bg-center border border-gray-200/80 shadow-[0_14px_38px_-16px_rgba(47,50,65,0.28)] aspect-video"
              style={{ backgroundImage: `url('${item.image}')` }}
            >
              {isClient && (
                <video
                  ref={videoRef}
                  src={item.video}
                  poster={item.image}
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>

          {/* Editorial Content Column */}
          <div
            className={`lg:col-span-6 ${
              isReversed ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f58634] mb-3">
              {numStr} — {item.shortLabel}
            </p>

            <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#2f3241] leading-tight tracking-tight mb-4">
              {item.title}
            </h3>

            <div className="w-12 h-[3px] bg-[#f58634] mb-5" />

            <p className="text-[15px] sm:text-base text-[#5c6070] leading-relaxed mb-6 sm:mb-7 max-w-none lg:max-w-xl">
              {item.description}
            </p>

            <div className="mb-7 sm:mb-8">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2f3241] mb-3.5">
                {item.listTitle}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[#434759] leading-snug"
                  >
                    <svg
                      className="w-4 h-4 text-[#f58634] shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#quote"
              className="inline-flex items-center gap-2 py-1 text-sm font-bold uppercase tracking-[0.12em] text-[#2f3241] border-b-2 border-[#f58634] hover:text-[#f58634] transition-colors"
            >
              <span>Request a Quote</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function CustomManufacturing() {
  return (
    <section id="manufacturing" className="w-full scroll-mt-16 sm:scroll-mt-20">
      {/* Full-bleed background intro with only the core original copy */}
      <div
        className="relative w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[540px] flex items-center bg-[#2f3241] bg-cover bg-center"
        style={{
          backgroundImage: `url('${manufacturingSection.introImage}')`,
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#2f3241]/92 via-[#2f3241]/72 to-[#2f3241]/45 lg:from-[#2f3241]/86 lg:via-[#2f3241]/60 lg:to-[#2f3241]/15"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28 w-full">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f58634] mb-3">
              {manufacturingSection.eyebrow}
            </p>
            <h2 className="text-[28px] sm:text-4xl lg:text-[48px] font-extrabold tracking-tight leading-[1.12] text-white mb-4 sm:mb-5">
              {manufacturingSection.title}
            </h2>
            <p className="text-[15px] sm:text-[17px] text-white/90 leading-relaxed mb-7 sm:mb-8">
              {manufacturingSection.description}
            </p>
            <a
              href={manufacturingSection.cta.href}
              className="inline-flex items-center justify-center min-h-[48px] sm:min-h-0 px-7 py-3.5 bg-[#f58634] hover:bg-[#ce792f] text-white text-xs sm:text-sm font-bold uppercase tracking-[0.14em] rounded-md transition-colors"
            >
              {manufacturingSection.cta.label}
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Category Jump Navigation */}
      <div className="bg-white border-y border-gray-200/80 relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 inset-y-0 w-10 bg-gradient-to-l from-white to-transparent md:hidden z-10"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Manufacturing formats"
            className="no-scrollbar flex items-center justify-start md:justify-center gap-5 sm:gap-8 lg:gap-10 overflow-x-auto scroll-px-4 snap-x py-3 sm:py-4 pr-8 md:pr-0"
          >
            {manufacturingSection.items.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="shrink-0 snap-start inline-flex items-center gap-2 py-1 text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em] text-[#5c6070] hover:text-[#f58634] active:text-[#f58634] transition-colors whitespace-nowrap"
              >
                <span className="text-[11px] font-extrabold text-[#f58634]/80">
                  0{idx + 1}
                </span>
                <span>{item.shortLabel}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Clean Alternating Editorial Dosage Rows */}
      <div>
        {manufacturingSection.items.map((item, idx) => (
          <ManufacturingRow key={item.id} item={item} index={idx} />
        ))}
      </div>
    </section>
  );
}
