import {
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Home,
  Hotel,
  Landmark,
  Palette,
  Plane,
  ShoppingBag,
  Utensils,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SECTORS, type SectorItem } from '../data/facilitiesData';
import { FacilityImage } from './FacilityImage';

const SECTOR_ICONS: Record<SectorItem['iconName'], typeof Building2> = {
  ShoppingBag,
  Building2,
  Hotel,
  GraduationCap,
  Home,
  Landmark,
  Palette,
  Factory,
  HeartPulse,
  Plane,
  Utensils,
};

function ArchitecturalVisualHeader({
  pattern,
  Icon,
}: {
  pattern: SectorItem['accentPattern'];
  Icon: typeof Building2;
}) {
  return (
    <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#142B3B] via-[#183C52] to-[#1F5B78] p-6 flex flex-col justify-between">
      {/* Subtle Architectural Geometry */}
      <svg
        className="absolute inset-0 h-full w-full opacity-20 pointer-events-none"
        viewBox="0 0 400 200"
        fill="none"
        aria-hidden="true"
      >
        {pattern === 'grid' && (
          <>
            <path d="M0 50H400M0 100H400M0 150H400" stroke="white" strokeWidth="1" />
            <path d="M80 0V200M160 0V200M240 0V200M320 0V200" stroke="white" strokeWidth="1" />
          </>
        )}
        {pattern === 'arch' && (
          <>
            <circle cx="320" cy="180" r="120" stroke="white" strokeWidth="1.2" />
            <circle cx="320" cy="180" r="80" stroke="white" strokeWidth="1" />
            <path d="M40 200V60L120 20V200" stroke="white" strokeWidth="1" />
          </>
        )}
        {pattern === 'lines' && (
          <>
            <path d="M-20 180L220 -20M60 220L320 -20M160 220L420 0" stroke="white" strokeWidth="1.2" />
          </>
        )}
        {pattern === 'facets' && (
          <>
            <polygon points="220,20 380,40 340,180 180,150" stroke="white" strokeWidth="1.2" />
            <polygon points="260,55 345,70 320,150 230,130" stroke="white" strokeWidth="1" />
          </>
        )}
        {pattern === 'horizon' && (
          <>
            <path d="M0 130H400M0 155H400" stroke="white" strokeWidth="1" />
            <rect x="260" y="35" width="70" height="95" stroke="white" strokeWidth="1.2" />
          </>
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/14 text-white border border-white/15">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </span>
      </div>

      <p className="relative z-10 text-xs font-medium tracking-wide text-white/75">
        UAE Sector Solutions
      </p>
    </div>
  );
}

export function SectorsSection() {
  return (
    <section id="sectors" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-12 sm:mb-14"
        >
          <p className="text-sm font-semibold tracking-wide text-[#1F5B78] mb-3">
            Sectors We Serve
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B3B] leading-tight">
            Supporting Every Industry. Maintaining Every Environment.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#252B30]/80 leading-relaxed">
            We provide integrated cleaning, technical maintenance and facilities
            management solutions tailored to the operational requirements of
            different industries across the UAE.
          </p>
        </motion.div>

        {/* Responsive Grid: 1 col mobile, 2 cols tablet, 3 cols laptop, 4 cols wide desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SECTORS.map((sector, index) => {
            const Icon = SECTOR_ICONS[sector.iconName];

            return (
              <motion.article
                key={sector.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.035, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-[#142B3B]/10 transition-shadow duration-200 hover:shadow-md"
              >
                {sector.image ? (
                  <div className="relative h-48 w-full overflow-hidden bg-[#142B3B]">
                    <FacilityImage
                      src={sector.image}
                      alt={sector.imageAlt ?? sector.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackLabel={sector.name}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#142B3B]/75 via-[#142B3B]/15 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute top-4 left-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#142B3B] shadow-xs">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </div>
                ) : (
                  <ArchitecturalVisualHeader
                    pattern={sector.accentPattern}
                    Icon={Icon}
                  />
                )}

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#142B3B] group-hover:text-[#1F5B78] transition-colors">
                      {sector.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#252B30]/80 leading-relaxed">
                      {sector.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
