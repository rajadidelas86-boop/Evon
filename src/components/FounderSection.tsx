import { Building2 } from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_INFO } from '../data/facilitiesData';

export function FounderSection() {
  return (
    <section
      id="leadership"
      className="bg-[#F4F6F7] py-16 sm:py-24 border-y border-[#142B3B]/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-white border border-[#142B3B]/10 p-8 sm:p-12 lg:p-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8">
              <p className="text-sm font-semibold tracking-wide text-[#1F5B78] mb-3">
                Leadership &amp; Company Vision
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B3B] leading-tight">
                Building Better Environments Through Professional Facility Services
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#252B30]/85 leading-relaxed max-w-2xl">
                WideSpace Facilities is focused on providing integrated cleaning,
                technical maintenance and facilities management solutions to
                businesses across the UAE.
              </p>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-[#142B3B]/10 lg:pl-10">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#142B3B] text-white">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#142B3B]">
                    {CONTACT_INFO.founder}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#1F5B78]">
                    Founder, {CONTACT_INFO.businessName}
                  </p>
                  <p className="mt-2 text-xs text-[#252B30]/65">
                    {CONTACT_INFO.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
