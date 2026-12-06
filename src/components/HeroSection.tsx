import { useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { IMAGES } from '../data/facilitiesData';
import { FacilityImage } from './FacilityImage';

const HERO_HIGHLIGHTS = [
  'Professional Cleaning Services',
  'Reliable Technical Maintenance',
  'Integrated Facilities Management',
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#142B3B] text-white"
    >
      {/* Background Architectural Photograph with Subtle Parallax */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <FacilityImage
          src={IMAGES.hero}
          alt="Modern commercial building complex in Dubai UAE with facilities maintenance team"
          priority
          className="h-full w-full object-cover object-center scale-105"
        />
      </motion.div>

      {/* Measured Contrast Scrim for WCAG AA Legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#142B3B]/95 via-[#142B3B]/85 to-[#142B3B]/60"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#142B3B]/90 via-transparent to-[#142B3B]/40"
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-16 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-28">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm font-medium tracking-wide text-[#9ACCE3] mb-4"
          >
            United Arab Emirates · Integrated Facilities Management
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold tracking-tight text-white leading-[1.12] text-[clamp(2.15rem,4.3vw,3.75rem)]"
          >
            Complete Facility Solutions. Cleaner, Safer and Better-Maintained Spaces.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl"
          >
            Your facilities deserve reliable care. We provide integrated cleaning,
            technical maintenance and facilities management services to businesses
            across the UAE.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
          >
            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.15 }}
              href="#contact"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#1F5B78] hover:bg-[#277093] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#142B3B]"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.a>

            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.15 }}
              href="#services"
              className="inline-flex items-center justify-center min-h-[48px] px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/25 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Explore Our Services
            </motion.a>
          </motion.div>
        </div>

        {/* Three Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-16 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-8"
        >
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item} className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/12 text-[#9ACCE3]">
                <Check className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-sm sm:text-base font-medium text-white/95">
                {item}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
