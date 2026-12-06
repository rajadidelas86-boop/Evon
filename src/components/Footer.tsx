import { Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CONTACT_INFO, FOOTER_LINKS } from '../data/facilitiesData';

export function Footer() {
  return (
    <footer className="bg-[#142B3B] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="WideSpace Facilities Home">
              <BrandLogo variant="light" />
            </a>
            <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed max-w-sm">
              Integrated Cleaning, Technical Maintenance &amp; Facilities
              Management Services Across the UAE.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold text-white mb-4">
              Contact Information
            </h2>
            <ul className="space-y-3 text-sm text-white/75">
              {CONTACT_INFO.telephoneDisplay && (
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-[#9ACCE3]" aria-hidden="true" />
                  <a
                    href={CONTACT_INFO.telephoneHref}
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.telephoneDisplay}
                  </a>
                </li>
              )}
              {CONTACT_INFO.email && (
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#9ACCE3]" aria-hidden="true" />
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="hover:text-white transition-colors break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </li>
              )}
              {CONTACT_INFO.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#9ACCE3]" aria-hidden="true" />
                  <span>{CONTACT_INFO.address}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-white/60">
          <p>© 2026 WideSpace Facilities. All Rights Reserved.</p>
          <p>{CONTACT_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
