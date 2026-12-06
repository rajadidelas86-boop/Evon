import {
  Award,
  Clock,
  Compass,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  WHY_CHOOSE_FEATURES,
  type FeatureItem,
} from '../data/facilitiesData';

const FEATURE_ICONS: Record<FeatureItem['iconName'], typeof Layers> = {
  Layers,
  ShieldCheck,
  Compass,
  Clock,
  Award,
  SlidersHorizontal,
};

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="bg-[#142B3B] text-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12 sm:mb-14"
        >
          <p className="text-sm font-semibold tracking-wide text-[#9ACCE3] mb-3">
            Why Choose Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Why Businesses Choose WideSpace Facilities
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_FEATURES.map((feature, index) => {
            const Icon = FEATURE_ICONS[feature.iconName];

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl bg-white/6 border border-white/12 p-6 sm:p-7 hover:bg-white/9 transition-colors duration-200"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1F5B78] text-white mb-5">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-white/80 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
