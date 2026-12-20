import { footerLinks, siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[#2f3241] text-white pt-10 sm:pt-11 pb-16 sm:pb-5">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 pb-7 sm:pb-8 border-b border-white/10">
          {/* Brand Column */}
          <div>
            <div className="bg-white inline-block px-3 py-2 rounded mb-5">
              <img
                src="/images/logo-white-bg.png"
                alt={siteConfig.name}
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-white/75 leading-relaxed mb-6">
              {siteConfig.tagline}
            </p>
            <div className="flex items-center gap-3 text-xs font-semibold">
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 lg:w-8 lg:h-8 rounded bg-white/10 hover:bg-[#f58634] flex items-center justify-center transition-colors"
              >
                f
              </a>
              <a
                href={siteConfig.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="w-10 h-10 lg:w-8 lg:h-8 rounded bg-white/10 hover:bg-[#f58634] flex items-center justify-center transition-colors"
              >
                X
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 lg:w-8 lg:h-8 rounded bg-white/10 hover:bg-[#f58634] flex items-center justify-center transition-colors"
              >
                in
              </a>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 lg:w-8 lg:h-8 rounded bg-white/10 hover:bg-[#f58634] flex items-center justify-center transition-colors"
              >
                ig
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-base font-bold mb-3.5 text-white relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-[#f58634]">
              Company
            </h3>
            <ul className="space-y-1.5 text-sm text-white/75">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-block py-0.5 hover:text-[#f58634] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Manufacturing Links */}
          <div>
            <h3 className="text-base font-bold mb-3.5 text-white relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-[#f58634]">
              Custom Manufacturing
            </h3>
            <ul className="space-y-1.5 text-sm text-white/75">
              {footerLinks.manufacturing.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-block py-0.5 hover:text-[#f58634] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Addresses Column */}
          <div>
            <h3 className="text-base font-bold mb-3.5 text-white relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-[#f58634]">
              Address
            </h3>
            <div className="space-y-2.5 text-sm text-white/75">
              {siteConfig.units.map((unit) => (
                <div key={unit.label}>
                  <p className="font-bold text-[#f58634] text-xs uppercase tracking-wider mb-0.5">
                    {unit.label}
                  </p>
                  <a
                    href={unit.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors block leading-snug"
                  >
                    {unit.fullAddress}
                  </a>
                  <p className="mt-0.5 text-xs">
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="hover:text-[#f58634]"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                    {" · "}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="hover:text-[#f58634] break-all sm:break-normal"
                    >
                      {siteConfig.email}
                    </a>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 text-center text-xs text-white/60">
          {siteConfig.copyright}
        </div>
      </div>
    </footer>
  );
}
