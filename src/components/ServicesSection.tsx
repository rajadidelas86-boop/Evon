import { useState } from 'react';
import {
  Briefcase,
  Building2,
  Droplets,
  HardHat,
  Layers,
  ShoppingBag,
  Sparkles,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/facilitiesData';
import { FacilityImage } from './FacilityImage';

const SERVICE_ICONS: Record<ServiceItem['iconName'], typeof Building2> = {
  Building2,
  Sparkles,
  ShoppingBag,
  Briefcase,
  Wrench,
  Zap,
  Droplets,
  Wind,
  HardHat,
  Layers,
};

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'cleaning', label: 'Cleaning Solutions' },
  { id: 'technical', label: 'Technical & FM' },
];

export function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');

  const visibleServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  return (
    <section id="services" className="bg-[#F4F6F7] py-16 sm:py-24 border-y border-[#142B3B]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-sm font-semibold tracking-wide text-[#1F5B78] mb-3">
              Our Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B3B] leading-tight">
              Complete Facility Solutions Under One Roof
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#252B30]/80 leading-relaxed">
              From everyday cleaning requirements to essential building
              maintenance, we provide practical facility solutions to keep your
              spaces operating smoothly.
            </p>
          </motion.div>

          {/* Segmented Filter Control */}
          <div
            role="tablist"
            aria-label="Filter services by discipline"
            className="inline-flex items-center gap-1 p-1 bg-white border border-[#142B3B]/12 rounded-xl self-start lg:self-auto shrink-0"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5B78] ${
                    isActive
                      ? 'bg-[#142B3B] text-white'
                      : 'text-[#252B30]/75 hover:text-[#142B3B] hover:bg-[#F4F6F7]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento-Style Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconName];
            const isFeatured = Boolean(service.image);

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.04, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -3 }}
                className={`group rounded-2xl bg-white border border-[#142B3B]/10 overflow-hidden transition-shadow duration-200 hover:shadow-md ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2 grid grid-cols-1 sm:grid-cols-12' : 'p-6 sm:p-7 flex flex-col justify-between'
                }`}
              >
                {isFeatured && service.image ? (
                  <>
                    <div className="sm:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-5">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1F5B78]/10 text-[#1F5B78]">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </span>
                          <span className="font-display text-sm font-semibold tabular-nums text-[#142B3B]/45">
                            {service.number}
                          </span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#142B3B]">
                          {service.title}
                        </h3>
                        <p className="mt-3 text-sm sm:text-base text-[#252B30]/80 leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#142B3B]/8 flex items-center justify-between text-xs font-medium text-[#1F5B78]">
                        <span>
                          {service.category === 'cleaning'
                            ? 'Integrated Cleaning Division'
                            : 'Technical & Engineering Division'}
                        </span>
                      </div>
                    </div>

                    <div className="sm:col-span-6 relative min-h-[210px] sm:min-h-full overflow-hidden bg-[#142B3B]">
                      <FacilityImage
                        src={service.image}
                        alt={service.imageAlt ?? service.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                        fallbackLabel={service.title}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4F6F7] text-[#1F5B78] group-hover:bg-[#1F5B78] group-hover:text-white transition-colors duration-200">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span className="font-display text-sm font-semibold tabular-nums text-[#142B3B]/40">
                          {service.number}
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#142B3B]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] text-[#252B30]/80 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#142B3B]/8 text-xs font-medium text-[#252B30]/55">
                      {service.category === 'cleaning'
                        ? 'Cleaning Services UAE'
                        : 'Technical Maintenance UAE'}
                    </div>
                  </>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
