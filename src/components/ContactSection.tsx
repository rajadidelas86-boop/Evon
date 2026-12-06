import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_INFO } from '../data/facilitiesData';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | 'address' | null>(null);

  const handleCopy = async (text: string, field: 'phone' | 'email' | 'address') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; direct links remain active
    }
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Intro + Direct Address Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-semibold tracking-wide text-[#1F5B78] mb-3">
              Contact Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B3B] leading-tight">
              Let&apos;s Discuss Your Facility Requirements
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#252B30]/80 leading-relaxed">
              Tell us about your business, property or facility requirements. Our
              team will be happy to discuss suitable cleaning and maintenance
              solutions.
            </p>

            {/* Primary Contact Person & Website Summary */}
            <div className="mt-8 rounded-2xl bg-[#F4F6F7] border border-[#142B3B]/10 p-6 space-y-4">
              {CONTACT_INFO.contactPerson && (
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-[#142B3B]/10 text-[#1F5B78]">
                    <User className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#252B30]/60">
                      Contact Person
                    </p>
                    <p className="mt-0.5 font-display text-base font-semibold text-[#142B3B]">
                      {CONTACT_INFO.contactPerson}
                    </p>
                  </div>
                </div>
              )}

              {CONTACT_INFO.websiteHref && (
                <div className="flex items-start gap-3.5 pt-3 border-t border-[#142B3B]/8">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-[#142B3B]/10 text-[#1F5B78]">
                    <Globe className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#252B30]/60">
                      Website
                    </p>
                    <a
                      href={CONTACT_INFO.websiteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F5B78] hover:text-[#142B3B] transition-colors"
                    >
                      {CONTACT_INFO.websiteDisplay}
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              {CONTACT_INFO.linkedinUrl && (
                <div className="flex items-start gap-3.5 pt-3 border-t border-[#142B3B]/8">
                  <a
                    href={CONTACT_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#1F5B78] hover:text-[#142B3B]"
                  >
                    LinkedIn Profile
                  </a>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Actionable Direct Contact Channels */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Telephone Card */}
            {CONTACT_INFO.telephoneDisplay && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl bg-white border border-[#142B3B]/12 p-6"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1F5B78]/10 text-[#1F5B78] mb-4">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#142B3B]">
                    Telephone
                  </h3>
                  <p className="mt-1 text-sm text-[#252B30]/70">
                    Speak directly with our UAE office team.
                  </p>
                  <p className="mt-3 font-display text-lg font-semibold tabular-nums text-[#142B3B]">
                    {CONTACT_INFO.telephoneDisplay}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <a
                    href={CONTACT_INFO.telephoneHref}
                    className="flex-1 inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-[#1F5B78] hover:bg-[#142B3B] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Call Now
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_INFO.telephoneDisplay, 'phone')}
                    aria-label="Copy telephone number"
                    className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-[#142B3B]/15 text-[#142B3B] hover:bg-[#F4F6F7] transition-colors cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-4 h-4 text-[#1F5B78]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* WhatsApp Card */}
            {CONTACT_INFO.whatsappDisplay && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl bg-white border border-[#142B3B]/12 p-6"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1F5B78]/10 text-[#1F5B78] mb-4">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#142B3B]">
                    WhatsApp
                  </h3>
                  <p className="mt-1 text-sm text-[#252B30]/70">
                    Message our team to discuss your facility scope.
                  </p>
                  <p className="mt-3 font-display text-lg font-semibold tabular-nums text-[#142B3B]">
                    {CONTACT_INFO.whatsappDisplay}
                  </p>
                </div>

                <div className="mt-5">
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-[#142B3B] hover:bg-[#1F5B78] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Chat on WhatsApp
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            )}

            {/* Email Card */}
            {CONTACT_INFO.email && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl bg-white border border-[#142B3B]/12 p-6 sm:col-span-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1F5B78]/10 text-[#1F5B78]">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold text-[#142B3B]">
                        Business Email
                      </h3>
                      <p className="mt-1 text-sm sm:text-base font-medium text-[#1F5B78] break-all">
                        {CONTACT_INFO.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={CONTACT_INFO.emailHref}
                      className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#1F5B78] hover:bg-[#142B3B] rounded-lg transition-colors whitespace-nowrap"
                    >
                      Send Email
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                      aria-label="Copy business email address"
                      className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-[#142B3B]/15 text-[#142B3B] hover:bg-[#F4F6F7] transition-colors cursor-pointer"
                    >
                      {copiedField === 'email' ? (
                        <Check className="w-4 h-4 text-[#1F5B78]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* UAE Office Address Card */}
            {CONTACT_INFO.address && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl bg-[#F4F6F7] border border-[#142B3B]/10 p-6 sm:col-span-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-[#142B3B]/10 text-[#1F5B78]">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#142B3B]">
                        UAE Office Address
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-[#252B30]/85 leading-relaxed">
                        {CONTACT_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {CONTACT_INFO.googleMapsUrl && (
                      <a
                        href={CONTACT_INFO.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#142B3B] bg-white hover:bg-[#142B3B] hover:text-white border border-[#142B3B]/15 rounded-lg transition-colors whitespace-nowrap"
                      >
                        View on Map
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT_INFO.address, 'address')}
                      aria-label="Copy office address"
                      className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg bg-white border border-[#142B3B]/15 text-[#142B3B] hover:bg-[#142B3B]/5 transition-colors cursor-pointer"
                    >
                      {copiedField === 'address' ? (
                        <Check className="w-4 h-4 text-[#1F5B78]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
