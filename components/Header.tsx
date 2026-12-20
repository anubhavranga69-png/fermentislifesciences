"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { navItems, siteConfig } from "@/data/site";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      if (currentY < 80 || mobileOpen) {
        setHidden(false);
      } else if (delta > 8) {
        setHidden(true);
        setOpenDropdown(null);
      } else if (delta < -8) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen]);

  // Lock background scroll on phone/tablet when drawer is open, close on Escape or resize to desktop
  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    window.addEventListener("keydown", handleKey);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileExpanded(null);
  };

  return (
    <>
      {/* Top Info Bar — only sits at the top of the page, scrolls away naturally */}
      <div className="bg-[#2f3241] text-white text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 overflow-hidden">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-2 hover:text-[#f58634] transition-colors shrink-0 font-medium"
            >
              <PhoneIcon />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <div className="hidden lg:flex items-center gap-5 text-white/80">
              {siteConfig.units.map((unit) => (
                <a
                  key={unit.label}
                  href={unit.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f58634] transition-colors truncate"
                >
                  <span className="font-semibold text-[#f58634] mr-1">
                    {unit.label}:
                  </span>
                  {unit.shortAddress}
                </a>
              ))}
            </div>
          </div>

          <SocialLinks className="flex items-center gap-3.5 shrink-0" iconClass="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Main Sticky Navigation — hides on scroll down, returns on scroll up */}
      <header
        className={`w-full sticky top-0 z-50 bg-white shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          hidden && !mobileOpen ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        {/* Main Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link href="/" onClick={closeMobile} className="flex items-center shrink-0">
              <img
                id="navbar-logo"
                src="/images/logo-white-bg.png"
                alt={siteConfig.name}
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isOpen = openDropdown === item.label;

                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() =>
                      item.children && setOpenDropdown(item.label)
                    }
                    onMouseLeave={() => item.children && setOpenDropdown(null)}
                  >
                    <a
                      href={item.href}
                      aria-expanded={item.children ? isOpen : undefined}
                      className={`px-3 py-2 text-sm font-semibold transition-colors flex items-center gap-1 font-[family-name:var(--font-heading)] ${
                        isOpen
                          ? "text-[#f58634]"
                          : "text-[#2f3241] hover:text-[#f58634]"
                      }`}
                    >
                      {item.label}
                      {item.children && (
                        <svg
                          className={`w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? "rotate-180 opacity-100" : "opacity-60"
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      )}
                    </a>

                    {item.children && (
                      <div
                        aria-hidden={!isOpen}
                        className={`absolute left-0 top-full pt-1.5 w-72 z-50 origin-top-left transition-[opacity,transform,visibility] duration-180 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
                          isOpen
                            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto visible"
                            : "opacity-0 -translate-y-1.5 scale-[0.97] pointer-events-none invisible"
                        }`}
                      >
                        <div className="bg-white rounded-lg shadow-[0_18px_42px_-12px_rgba(47,50,65,0.22)] border border-gray-100 py-2 max-h-96 overflow-y-auto overscroll-contain">
                          {item.children.map((child) => (
                            <a
                              key={child.label}
                              href={child.href}
                              tabIndex={isOpen ? undefined : -1}
                              onClick={() => setOpenDropdown(null)}
                              className="block px-4 py-2 text-sm text-[#2f3241] hover:bg-[#fafafa] hover:text-[#f58634] transition-colors"
                            >
                              {child.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Phone/Tablet Quick Call + Menu Trigger */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href={`tel:${siteConfig.phone}`}
                aria-label={`Call ${siteConfig.phoneDisplay}`}
                className="inline-flex md:hidden items-center justify-center w-10 h-10 rounded-md bg-[#f58634]/10 text-[#f58634] active:bg-[#f58634]/20 transition-colors"
              >
                <PhoneIcon className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                className="w-11 h-11 flex items-center justify-center rounded-md text-[#2f3241] hover:bg-gray-100 active:bg-gray-200 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  {mobileOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-gray-100 bg-white max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain shadow-xl"
          >
            <nav aria-label="Mobile navigation" className="px-4 sm:px-6 py-4 space-y-1">
              {navItems.map((item) => {
                const isExpanded = mobileExpanded === item.label;

                if (!item.children) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={closeMobile}
                      className="block px-3 py-3 text-[15px] font-semibold text-[#2f3241] hover:text-[#f58634] active:bg-gray-50 rounded-md font-[family-name:var(--font-heading)]"
                    >
                      {item.label}
                    </a>
                  );
                }

                return (
                  <div key={item.label} className="rounded-md overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setMobileExpanded((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      className="w-full flex items-center justify-between px-3 py-3 text-[15px] font-semibold text-[#2f3241] hover:text-[#f58634] active:bg-gray-50 rounded-md font-[family-name:var(--font-heading)] text-left"
                    >
                      <span>{item.label}</span>
                      <svg
                        className={`w-4 h-4 text-[#6c7080] transition-transform duration-200 ${
                          isExpanded ? "rotate-180 text-[#f58634]" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    <div
                      aria-hidden={!isExpanded}
                      className={`grid transition-[grid-template-rows,opacity] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isExpanded
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0 pointer-events-none"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          className={`pl-4 pr-2 pb-2 space-y-0.5 border-l-2 border-[#f58634]/35 ml-3 mb-1 transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isExpanded ? "translate-y-0" : "-translate-y-1.5"
                          }`}
                        >
                          <a
                            href={item.href}
                            tabIndex={isExpanded ? undefined : -1}
                            onClick={closeMobile}
                            className="block px-3 py-2 text-[13px] font-bold text-[#f58634] rounded-md active:bg-orange-50"
                          >
                            View All {item.label}
                          </a>
                          {item.children.map((child) => (
                            <a
                              key={child.label}
                              href={child.href}
                              tabIndex={isExpanded ? undefined : -1}
                              onClick={closeMobile}
                              className="block px-3 py-2 text-[14px] text-[#5c6070] hover:text-[#f58634] active:bg-gray-50 rounded-md"
                            >
                              {child.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Quick Actions & Contact Details for Phone/Tablet */}
              <div className="pt-4 mt-4 border-t border-gray-100 space-y-3 pb-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${siteConfig.phone}`}
                    onClick={closeMobile}
                    className="flex items-center justify-center gap-2 w-full min-h-[46px] px-4 py-2.5 bg-[#f58634] hover:bg-[#ce792f] text-white font-bold rounded-md text-sm transition-colors"
                  >
                    <PhoneIcon className="w-4 h-4" />
                    <span>Call {siteConfig.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    onClick={closeMobile}
                    className="flex items-center justify-center w-full min-h-[46px] px-4 py-2.5 border border-gray-200 text-[#2f3241] hover:border-[#f58634] hover:text-[#f58634] font-semibold rounded-md text-sm transition-colors truncate"
                  >
                    Email Us
                  </a>
                </div>

                {/* Units (hidden in top bar below lg) */}
                <div className="pt-2 space-y-2 md:space-y-1.5">
                  {siteConfig.units.map((unit) => (
                    <a
                      key={unit.label}
                      href={unit.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-xs text-[#6c7080] hover:text-[#f58634] leading-snug px-1"
                    >
                      <span className="font-bold text-[#f58634] mr-1.5">
                        {unit.label}:
                      </span>
                      {unit.shortAddress}
                    </a>
                  ))}
                </div>

                {/* Social Icons (hidden in top bar on phone) */}
                <div className="pt-2 flex md:hidden items-center justify-between px-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#6c7080]">
                    Follow Us
                  </span>
                  <SocialLinks
                    className="flex items-center gap-4 text-[#2f3241]"
                    iconClass="w-4 h-4"
                    dark
                  />
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Subtle tap-outside backdrop for mobile/tablet drawer */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={closeMobile}
          className="fixed inset-0 bg-black/35 z-40 lg:hidden"
        />
      )}
    </>
  );
}

function SocialLinks({
  className,
  iconClass,
  dark = false,
}: {
  className: string;
  iconClass: string;
  dark?: boolean;
}) {
  const linkClass = dark
    ? "text-[#2f3241]/80 hover:text-[#f58634] transition-colors"
    : "text-white/85 hover:text-[#f58634] transition-colors";

  return (
    <div className={className}>
      <a
        href={siteConfig.socials.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className={linkClass}
      >
        <svg className={`${iconClass} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      </a>
      <a
        href={siteConfig.socials.twitter}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="X"
        className={linkClass}
      >
        <svg className={`${iconClass} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>
      <a
        href={siteConfig.socials.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className={linkClass}
      >
        <svg className={`${iconClass} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      </a>
      <a
        href={siteConfig.socials.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className={linkClass}
      >
        <svg className={`${iconClass} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      </a>
    </div>
  );
}

function PhoneIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
}
