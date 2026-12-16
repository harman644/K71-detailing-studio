/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingModal } from './components/BookingModal';
import { ExperienceSection } from './components/ExperienceSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { InstagramSection } from './components/InstagramSection';
import { LightboxModal, type LightboxState } from './components/LightboxModal';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ServiceModal } from './components/ServiceModal';
import { ServicesSection } from './components/ServicesSection';
import { TransformationGallery } from './components/TransformationGallery';
import { WhyChooseSection } from './components/WhyChooseSection';
import type { ServiceItem } from './data/studioData';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState<string | undefined>(undefined);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const handleOpenBooking = useCallback((service?: string) => {
    setBookingService(service);
    setBookingOpen(true);
  }, []);

  const handleCloseBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F5F5F3]">
      <Preloader />

      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar onOpenBooking={handleOpenBooking} />

      <main>
        <Hero onOpenBooking={handleOpenBooking} />
        <AboutSection />
        <ServicesSection
          onExploreService={setActiveService}
          onBookService={handleOpenBooking}
        />
        <ExperienceSection
          onOpenLightbox={(_frame, index) => setLightbox({ kind: 'experience', index })}
        />
        <WhyChooseSection />
        <TransformationGallery
          onOpenFullscreen={(_study, index) => setLightbox({ kind: 'transformation', index })}
          onBookService={handleOpenBooking}
        />
        <InstagramSection />
        <LocationSection
          quotaExceeded={mapsQuotaExceeded}
          onOpenBooking={handleOpenBooking}
        />
      </main>

      <Footer
        onSelectService={setActiveService}
        onOpenBooking={handleOpenBooking}
      />

      <FloatingWhatsApp />

      <BookingModal
        open={bookingOpen}
        initialService={bookingService}
        onClose={handleCloseBooking}
      />

      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onBookService={handleOpenBooking}
      />

      <LightboxModal state={lightbox} onChange={setLightbox} />
    </div>
  );
}
