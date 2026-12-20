import { BrandTape } from "@/components/BrandTape";
import { CustomManufacturing } from "@/components/CustomManufacturing";
import { Header } from "@/components/Header";
import { HeroVideo } from "@/components/HeroVideo";
import { Footer } from "@/components/Footer";
import { PrivateLabelShowcase } from "@/components/PrivateLabelShowcase";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { QuoteForm } from "@/components/QuoteForm";
import { StatsStrip } from "@/components/StatsStrip";
import { WelcomeGate } from "@/components/WelcomeGate";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  aboutContent,
  heroContent,
  serviceHighlights,
  siteConfig,
} from "@/data/site";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-clip">
      <WelcomeGate />
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section
          className="relative min-h-[72svh] sm:min-h-[560px] lg:min-h-[calc(100vh-116px)] lg:max-h-[720px] flex items-center bg-[#181b25] bg-cover bg-center overflow-hidden"
          style={{ backgroundImage: `url('${heroContent.backgroundImage}')` }}
        >
          {/* Native full-bleed looping muted HTML5 background video (mounted post-hydration) */}
          {heroContent.backgroundVideoSrc && (
            <HeroVideo
              src={heroContent.backgroundVideoSrc}
              poster={heroContent.backgroundImage}
            />
          )}

          {/* Crisp directional slate scrim — deep contrast behind copy, clear video on right */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#161922]/92 via-[#161922]/78 to-[#161922]/50 lg:from-[#161922]/90 lg:via-[#161922]/60 lg:to-[#161922]/18"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#161922]/45 to-transparent"
          />

          <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 w-full">
            <div className="max-w-2xl">
              {/* Eyebrow matching rest of site */}
              <div className="flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5">
                <span
                  aria-hidden="true"
                  className="w-6 sm:w-8 h-[2px] bg-[#f58634] rounded-full shrink-0"
                />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-white/95">
                  {heroContent.eyebrow}
                </span>
              </div>

              <h1 className="text-[28px] sm:text-5xl lg:text-[52px] font-extrabold text-white leading-[1.12] sm:leading-[1.09] tracking-[-0.025em] mb-4 sm:mb-5">
                {heroContent.title}
              </h1>

              {/* Signature orange accent bar */}
              <div className="w-12 sm:w-14 h-[3px] bg-[#f58634] mb-5 sm:mb-6" />

              <p className="text-[15px] sm:text-[17px] text-white/85 leading-relaxed mb-7 sm:mb-9 max-w-xl">
                {heroContent.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <a
                  href={heroContent.primaryCta.href}
                  className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] sm:min-h-0 bg-[#f58634] hover:bg-[#ce792f] text-white font-bold text-xs sm:text-sm uppercase tracking-[0.14em] rounded-md transition-all shadow-lg shadow-black/20"
                >
                  <span>{heroContent.primaryCta.label}</span>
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
                </a>
                <a
                  href={heroContent.secondaryCta.href}
                  className="inline-flex items-center justify-center px-7 py-3.5 min-h-[48px] sm:min-h-0 bg-white/10 hover:bg-white hover:text-[#2f3241] backdrop-blur-sm border border-white/35 hover:border-white text-white font-bold text-xs sm:text-sm uppercase tracking-[0.14em] rounded-md transition-colors"
                >
                  {heroContent.secondaryCta.label}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Service Highlight Boxes (matches original full-width 3-column orange layout) */}
        <section className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {serviceHighlights.map((item) => (
              <div
                key={item.title}
                style={{ backgroundColor: item.bgColor }}
                className="text-center text-white px-6 sm:px-10 md:px-6 lg:px-14 py-12 sm:py-14 lg:py-[72px] flex flex-col items-center group transition-all duration-300 border-b border-white/15 last:border-b-0 md:border-b-0"
              >
                <a href={item.href} className="mb-5 lg:mb-6 block">
                  <img
                    src={item.iconImage}
                    alt={item.title}
                    className="w-16 h-16 lg:w-20 lg:h-20 object-contain mx-auto transition-transform duration-300 group-hover:scale-110"
                  />
                </a>
                <h2 className="text-lg md:text-[18px] lg:text-[22px] font-bold text-white mb-3 lg:mb-4 leading-snug">
                  <a href={item.href} className="hover:opacity-90 transition-opacity">
                    {item.title}
                  </a>
                </h2>
                <p className="text-[14px] sm:text-[15px] text-white/95 leading-relaxed mb-6 lg:mb-7 max-w-sm flex-1">
                  {item.description}
                </p>
                <a
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-white hover:opacity-85 transition-all"
                >
                  <span>{item.cta}</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* About / Your Ideal Partner Section */}
        <section id="about" className="py-14 sm:py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f58634] mb-3">
                  {aboutContent.eyebrow}
                </p>
                <h2 className="text-[28px] sm:text-4xl lg:text-[42px] font-extrabold text-[#2f3241] tracking-tight leading-[1.12] mb-4">
                  {aboutContent.title}
                </h2>
                <div className="w-14 h-[3px] bg-[#f58634] mb-5 sm:mb-6" />
                <p className="text-[15px] sm:text-base text-[#5c6070] leading-relaxed mb-7 sm:mb-8 max-w-none lg:max-w-xl">
                  {aboutContent.description}
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6">
                  <a
                    href={aboutContent.cta.href}
                    className="inline-flex items-center justify-center min-h-[48px] sm:min-h-0 px-7 py-3.5 bg-[#f58634] hover:bg-[#ce792f] text-white font-bold text-xs sm:text-sm uppercase tracking-[0.14em] rounded-md transition-colors shadow-sm"
                  >
                    {aboutContent.cta.label}
                  </a>
                  <a
                    href={aboutContent.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center sm:justify-start gap-2.5 min-h-[44px] sm:min-h-0 text-sm font-bold text-[#2f3241] hover:text-[#f58634] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-full border border-[#2f3241]/20 group-hover:border-[#f58634] group-hover:bg-[#f58634] group-hover:text-white flex items-center justify-center transition-colors">
                      <svg className="w-3 h-3 fill-current ml-0.5" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                    <span>Watch Facility Video</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <a
                  href={aboutContent.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Play Fermentis Life Sciences facility video"
                  className="group relative block rounded-xl overflow-hidden bg-[#2f3241] aspect-[16/10] ring-1 ring-gray-200/80 shadow-[0_22px_50px_-20px_rgba(47,50,65,0.32)]"
                >
                  <img
                    src={aboutContent.image}
                    alt="Tablet manufacturing facility"
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#161922]/55 via-[#161922]/10 to-transparent transition-opacity duration-300 group-hover:opacity-90"
                  />

                  {/* Refined centered play control */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/92 text-[#2f3241] shadow-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-[#f58634] group-hover:text-white">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-1" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>

                  {/* Subtle bottom location line */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 left-4 sm:bottom-4 sm:left-5 text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase text-white/90"
                  >
                    IMT Manesar, Gurugram
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Strip */}
        <StatsStrip />

        {/* Our Process Scroll Flowchart */}
        <ProcessTimeline />

        {/* Request A Price Quote Section */}
        <section
          id="quote"
          className="relative py-14 sm:py-20 bg-[#2f3241] bg-cover bg-center scroll-mt-16 sm:scroll-mt-20"
          style={{ backgroundImage: `url('/images/cta-bg.jpg')` }}
        >
          <div className="absolute inset-0 bg-[#2f3241]/88" />
          <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
              <div className="text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f58634] mb-3">
                  Get Started
                </p>
                <h2 className="text-[28px] sm:text-4xl font-extrabold mb-4 sm:mb-5 leading-tight">
                  Request A Price Quote
                </h2>
                <p className="text-[15px] sm:text-base text-white/80 leading-relaxed mb-6 sm:mb-8 max-w-none lg:max-w-lg">
                  Fill out our &ldquo;get a quote&rdquo; form and we&apos;ll send
                  you a custom price quote so you can start making your
                  nutraceutical supplements.
                </p>
                <div className="space-y-2.5 sm:space-y-3 text-sm sm:text-base">
                  <p>
                    <span className="text-white/60">Call us: </span>
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="inline-block py-0.5 font-bold text-[#f58634] hover:underline"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    <span className="text-white/60">Email us at: </span>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="inline-block py-0.5 font-bold text-[#f58634] hover:underline break-all sm:break-normal"
                    >
                      {siteConfig.email}
                    </a>
                  </p>
                </div>
              </div>

              <QuoteForm />
            </div>
          </div>
        </section>

        {/* Running Brand Tape Divider */}
        <BrandTape text="Fermentis Life Sciences Pvt Ltd" />

        {/* Custom Manufacturing Bold Showcase */}
        <CustomManufacturing />

        {/* Private Label Stock Categories — scroll-driven card spread */}
        <PrivateLabelShowcase />

        {/* Bottom CTA Strip */}
        <section className="bg-[#f58634] text-white py-8 sm:py-9">
          <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">
              Request A Price Quote
            </h2>
            <p className="text-sm sm:text-[15px] text-white/95 mb-4 max-w-2xl mx-auto">
              Fill out our &ldquo;get a quote&rdquo; form and we&apos;ll send you
              a custom price quote so you can start making your nutraceutical
              supplements.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto">
              <a
                href="#quote"
                className="inline-flex items-center justify-center min-h-[46px] sm:min-h-0 px-7 py-2.5 bg-[#2f3241] hover:bg-[#1f222d] text-white font-bold text-sm uppercase tracking-wider rounded-md transition-colors"
              >
                Request a Custom Quote
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center justify-center min-h-[46px] sm:min-h-0 px-7 py-2.5 bg-white text-[#2f3241] hover:bg-gray-100 font-bold text-sm rounded-md transition-colors"
              >
                Call: {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
