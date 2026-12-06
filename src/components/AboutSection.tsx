import { motion } from 'motion/react';
import { IMAGES } from '../data/facilitiesData';
import { FacilityImage } from './FacilityImage';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-sm font-semibold tracking-wide text-[#1F5B78] mb-3">
              About WideSpace Facilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B3B] leading-tight">
              Your Trusted Partner in Facilities Management
            </h2>

            <div className="mt-6 space-y-5 text-base sm:text-[17px] text-[#252B30]/85 leading-relaxed">
              <p>
                At WideSpace Facilities, we understand that maintaining a
                professional, clean and safe environment is essential to every
                business.
              </p>
              <p>
                We provide integrated cleaning, technical maintenance and
                facilities management services tailored to the operational needs
                of different industries.
              </p>
              <p>
                Our approach focuses on reliability, service quality and
                maintaining environments where businesses, employees and
                customers can thrive.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#142B3B]/10 grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-medium text-[#252B30]/60">
                  Service Coverage
                </p>
                <p className="mt-1 font-display text-base font-semibold text-[#142B3B]">
                  Across the UAE
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#252B30]/60">
                  Core Focus
                </p>
                <p className="mt-1 font-display text-base font-semibold text-[#142B3B]">
                  Cleaning &amp; Technical Care
                </p>
              </div>
            </div>
          </motion.div>

          {/* Photography Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] overflow-hidden rounded-2xl border border-[#142B3B]/10 bg-[#F4F6F7]">
              <FacilityImage
                src={IMAGES.about}
                alt="WideSpace Facilities operations team reviewing checklists inside a modern UAE commercial building atrium"
                className="h-full w-full object-cover lg:h-full"
                fallbackLabel="WideSpace Facilities UAE Operations"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
