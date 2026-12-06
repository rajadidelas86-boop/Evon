import { ArrowRight, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_INFO, IMAGES } from '../data/facilitiesData';
import { FacilityImage } from './FacilityImage';

export function CtaBannerSection() {
  return (
    <section className="relative overflow-hidden bg-[#0F2B28] text-white py-20 sm:py-28">
      {/* Commercial Property Backdrop */}
      <div className="absolute inset-0" aria-hidden="true">
        <FacilityImage
          src={IMAGES.hero}
          alt="Wide architectural view of a modern commercial property in Dubai"
          className="h-full w-full object-cover object-center opacity-35"
        />
      </div>

      {/* Deep Dark-Green & Navy Architectural Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#0B2523]/92 via-[#102E34]/88 to-[#142B3B]/92"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-sm font-semibold tracking-wide text-[#8CD1C5] mb-3">
            Clean Spaces. Reliable Maintenance. Better Facilities.
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight mx-auto max-w-3xl">
            Let&apos;s Take Better Care of Your Facilities.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-white/85 leading-relaxed mx-auto max-w-2xl">
            Looking for reliable cleaning and technical maintenance services for
            your business or property? Connect with WideSpace Facilities to
            discuss your requirements.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.15 }}
              href="#contact"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#142B3B] bg-white hover:bg-[#F4F6F7] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2B28]"
            >
              Contact Our Team
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.a>

            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.15 }}
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/12 hover:bg-white/20 border border-white/25 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Discuss Your Requirements
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
