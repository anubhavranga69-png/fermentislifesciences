interface BrandTapeProps {
  text?: string;
}

const REPEATS = 8;

export function BrandTape({
  text = "Fermentis Life Sciences Pvt Ltd",
}: BrandTapeProps) {
  const items = Array.from({ length: REPEATS }, (_, i) => i);

  return (
    <div
      aria-label={text}
      className="brand-tape relative w-full bg-[#f58634] text-white overflow-hidden select-none border-y border-white/15 py-2.5"
    >
      <div className="brand-tape-track">
        {/* Track copy 1 */}
        <div className="flex items-center shrink-0">
          {items.map((i) => (
            <span
              key={`a-${i}`}
              className="inline-flex items-center gap-6 px-6 text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] font-[family-name:var(--font-heading)] whitespace-nowrap"
            >
              <span>{text}</span>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-white/75"
              />
            </span>
          ))}
        </div>

        {/* Track copy 2 (for seamless infinite loop) */}
        <div aria-hidden="true" className="flex items-center shrink-0">
          {items.map((i) => (
            <span
              key={`b-${i}`}
              className="inline-flex items-center gap-6 px-6 text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] font-[family-name:var(--font-heading)] whitespace-nowrap"
            >
              <span>{text}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/75" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
