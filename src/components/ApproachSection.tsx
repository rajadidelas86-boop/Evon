import { CalendarCheck, CheckCircle2, ClipboardList } from 'lucide-react';
import { motion } from 'motion/react';
import { APPROACH_STEPS, type ApproachStep } from '../data/facilitiesData';

const STEP_ICONS: Record<ApproachStep['iconName'], typeof ClipboardList> = {
  ClipboardList,
  CalendarCheck,
  CheckCircle2,
};

export function ApproachSection() {
  return (
    <section id="approach" className="bg-[#F4F6F7] py-16 sm:py-24 border-b border-[#142B3B]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-14"
        >
          <p className="text-sm font-semibold tracking-wide text-[#1F5B78] mb-3">
            Our Working Approach
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B3B] leading-tight">
            A Simple Approach to Better Facility Management
          </h2>
        </motion.div>

        <div className="relative">
          {/* Desktop Horizontal Connecting Line */}
          <div
            className="hidden lg:block absolute top-11 left-[16%] right-[16%] h-px bg-[#142B3B]/15"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {APPROACH_STEPS.map((item, index) => {
              const Icon = STEP_ICONS[item.iconName];

              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative flex flex-col bg-white rounded-2xl border border-[#142B3B]/10 p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#142B3B] text-white">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-2xl font-bold tabular-nums text-[#1F5B78]/35">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#142B3B]">
                    {item.step} – {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#252B30]/80 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
