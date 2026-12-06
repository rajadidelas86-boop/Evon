import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/facilitiesData';
import { FacilityImage } from './FacilityImage';

export function GallerySection() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="gallery" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-sm font-semibold tracking-wide text-[#1F5B78] mb-3">
            Industries Gallery
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B3B] leading-tight">
            Professional Spaces. Quality Environments.
          </h2>
        </motion.div>

        {/* Responsive Masonry Columns */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.45,
                delay: Math.min(index * 0.05, 0.25),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="break-inside-avoid group relative overflow-hidden rounded-2xl border border-[#142B3B]/10 bg-[#F4F6F7]"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                aria-label={`View larger image of ${item.category}: ${item.title}`}
                className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1F5B78]"
              >
                <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
                  <FacilityImage
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackLabel={item.category}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#142B3B]/85 via-[#142B3B]/20 to-transparent"
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 text-[#142B3B] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                  <figcaption className="absolute bottom-0 inset-x-0 p-5 text-white">
                    <p className="text-xs font-medium text-[#9ACCE3]">
                      {item.category}
                    </p>
                    <p className="mt-0.5 font-display text-lg font-semibold text-white">
                      {item.title}
                    </p>
                  </figcaption>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#142B3B]/88 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#142B3B]/85 text-white hover:bg-[#142B3B] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="aspect-[16/10] w-full bg-[#142B3B]">
                <FacilityImage
                  src={selectedItem.image}
                  alt={selectedItem.alt}
                  className="h-full w-full object-cover"
                  fallbackLabel={selectedItem.category}
                />
              </div>
              <div className="p-5 sm:p-6 bg-white">
                <p className="text-xs font-semibold text-[#1F5B78]">
                  {selectedItem.category}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#142B3B]">
                  {selectedItem.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#252B30]/75">
                  {selectedItem.alt}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
