/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { SectorsSection } from './components/SectorsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ApproachSection } from './components/ApproachSection';
import { GallerySection } from './components/GallerySection';
import { FounderSection } from './components/FounderSection';
import { CtaBannerSection } from './components/CtaBannerSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#252B30]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#142B3B] focus:text-white focus:rounded-lg"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="flex-1">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <SectorsSection />
          <WhyChooseSection />
          <ApproachSection />
          <GallerySection />
          <FounderSection />
          <CtaBannerSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
