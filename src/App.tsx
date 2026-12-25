import { useState } from 'react';
import { Accessibility, CreditCard, Sparkles, Star } from 'lucide-react';
import { BUSINESS } from './data/business';
import { WaveDivider, useShopStatus } from './components/BrandMark';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { PricingQuoteSection } from './components/PricingQuoteSection';
import { ReviewsSection } from './components/ReviewsSection';
import { GallerySection } from './components/GallerySection';
import { VisitFlowSection } from './components/VisitFlowSection';
import { FaqSection } from './components/FaqSection';
import { VisitMapSection } from './components/VisitMapSection';
import { Footer, MobileActionBar } from './components/Footer';

const TRUST_ITEMS = [
  { icon: Star, text: `${BUSINESS.yelpRating}★ Yelp (${BUSINESS.yelpReviewCount} reviews)` },
  { icon: Star, text: `${BUSINESS.googleRating}★ Google (${BUSINESS.googleReviewCount} reviews)` },
  { icon: Sparkles, text: 'Women-Owned & Open to All' },
  { icon: CreditCard, text: 'Credit, Debit & NFC Mobile Payments' },
  { icon: Accessibility, text: 'Wheelchair-Accessible Entrance & Parking' },
];

export default function App() {
  const status = useShopStatus();
  const [selectedService, setSelectedService] = useState('Full grooming');

  const jumpToComposer = (service?: string) => {
    if (service) setSelectedService(service);
    document.getElementById('quote-composer')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8F0] text-[#2B1F1B]">
      <Header status={status} />

      <main className="flex-1">
        <Hero onQuickBook={() => jumpToComposer()} />

        {/* Verified Trust & Amenities Strip */}
        <div className="border-y border-[#EBDCCB] bg-white/80 py-3.5 overflow-hidden">
          <div className="flex w-max animate-marquee gap-8 px-4">
            {[...TRUST_ITEMS, ...TRUST_ITEMS].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.text}-${idx}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#3F302A] whitespace-nowrap"
                >
                  <Icon className="w-4 h-4 text-[#E05A37]" aria-hidden="true" />
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        <WaveDivider fill="#FCEEE0" className="bg-white/80 -mb-px" />
        <ServicesSection onSelectService={jumpToComposer} />
        <WaveDivider fill="#FFF8F0" className="bg-[#FCEEE0] -mb-px" />

        <PricingQuoteSection
          selectedService={selectedService}
          onChangeService={setSelectedService}
        />

        <WaveDivider fill="#FCEEE0" className="bg-[#FFF8F0] -mb-px" />
        <ReviewsSection />
        <WaveDivider fill="#FFF8F0" className="bg-[#FCEEE0] -mb-px" />

        <GallerySection />

        <WaveDivider fill="#FCEEE0" className="bg-[#FFF8F0] -mb-px" />
        <VisitFlowSection />
        <WaveDivider fill="#FFF8F0" className="bg-[#FCEEE0] -mb-px" />

        <FaqSection />

        <WaveDivider fill="#FCEEE0" className="bg-[#FFF8F0] -mb-px" />
        <VisitMapSection todayIndex={status.dayIndex} />
      </main>

      <Footer />
      <MobileActionBar />
    </div>
  );
}
