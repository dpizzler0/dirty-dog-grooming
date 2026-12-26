import { CheckCircle2, Clock, MapPin, MessageCircle, Navigation, Phone, Sparkles } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { StarRow } from './BrandMark';

export function Hero({ onQuickBook }: { onQuickBook: () => void }) {
  const defaultSmsHref = `${BUSINESS.phoneSms}?&body=${encodeURIComponent(
    'Hi Dirty Dog Grooming! I’d like to check availability for grooming. Breed/weight: [__], Service: [Full groom / Bath & brush / Nails].'
  )}`;

  return (
    <section id="top" className="relative overflow-hidden bg-[#FFF8F0] pt-8 pb-14 sm:pt-12 sm:pb-20">
      {/* Decorative soft bubbles */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 w-72 h-72 rounded-full bg-[#FCEEE0] opacity-70 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-32 -left-16 w-56 h-56 rounded-full bg-[#E3F3F3] opacity-75 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 animate-fade-up">
            {/* Verified Rating & Ownership Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <a
                href={BUSINESS.yelpUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#EBDCCB] shadow-xs text-xs font-bold text-[#2B1F1B] hover:border-[#E05A37] transition-colors"
              >
                <StarRow rating={5} size="w-3.5 h-3.5" />
                <span>{BUSINESS.yelpRating} Yelp</span>
                <span className="text-[#7D675E] font-medium">({BUSINESS.yelpReviewCount})</span>
              </a>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#EBDCCB] shadow-xs text-xs font-bold text-[#2B1F1B] hover:border-[#1F6E78] transition-colors"
              >
                <StarRow rating={5} size="w-3.5 h-3.5" />
                <span>{BUSINESS.googleRating} Google</span>
                <span className="text-[#7D675E] font-medium">({BUSINESS.googleReviewCount})</span>
              </a>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#E3F3F3] text-[#1F6E78] text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Women-Owned
              </span>
            </div>

            <h1 className="font-display font-bold text-[2.55rem] sm:text-[3.5rem] lg:text-[4rem] leading-[1.06] tracking-[-0.025em] text-[#2B1F1B]">
              Clean, happy,{' '}
              <span className="italic text-[#E05A37] font-semibold whitespace-nowrap">tail-wagging</span>{' '}
              pups in Rowland Heights.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[18px] leading-relaxed text-[#5A463E] max-w-xl">
              Gentle neighborhood grooming led by <strong className="text-[#2B1F1B]">Eva</strong> inside{' '}
              <strong className="text-[#2B1F1B]">{BUSINESS.plaza}</strong> — full haircuts, bath &amp; brush,
              puppy first-grooms, and walk-in nail trims &amp; grinding.
            </p>

            {/* Primary Conversion Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <a
                href={BUSINESS.phoneTel}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#E05A37] hover:bg-[#C84726] text-white font-bold text-[15px] shadow-warm active:translate-y-0.5 transition-all"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>

              <a
                href={defaultSmsHref}
                onClick={(e) => {
                  // On desktop browsers, guide to our interactive composer for easy copy/build
                  if (window.innerWidth >= 768) {
                    e.preventDefault();
                    onQuickBook();
                  }
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#1F6E78] hover:bg-[#17555D] text-white font-bold text-[15px] shadow-warm active:translate-y-0.5 transition-all"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                Text to Book
              </a>

              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-white hover:bg-[#FCEEE0] text-[#2B1F1B] border border-[#E6D4C2] font-bold text-[15px] transition-colors"
              >
                <Navigation className="w-4 h-4 text-[#E05A37] shrink-0" aria-hidden="true" />
                Directions
              </a>
            </div>

            {/* Verified Micro Highlights */}
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 text-sm text-[#5A463E]">
              <div className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#E05A37] shrink-0" aria-hidden="true" />
                <span>{BUSINESS.street} (next to Marshalls)</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#1F6E78] shrink-0" aria-hidden="true" />
                <span>{BUSINESS.yelpResponseTime} avg Yelp response</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#2F855A] shrink-0" aria-hidden="true" />
                <span>Walk-in nail trims &amp; grind</span>
              </div>
            </div>
          </div>

          {/* Right Custom Editorial Illustration Column */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[430px]">
              {/* Soft tilted backdrop card */}
              <div
                className="absolute inset-3 -rotate-3 rounded-[36px] bg-[#FCEEE0] border-2 border-[#F4DFC8]"
                aria-hidden="true"
              />

              {/* Main Illustration Card */}
              <div className="relative rounded-[36px] overflow-hidden bg-[#FFF8F0] border-4 border-white shadow-warm-lg">
                <img
                  src="./assets/hero-bath.jpg"
                  alt="Playful illustration of a happy fluffy puppy in a bubbly teal bath tub"
                  width={880}
                  height={880}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-auto object-cover block"
                />
              </div>

              {/* Floating Verified Sticker #1 */}
              <div className="hidden sm:flex items-center gap-2.5 absolute -left-7 top-10 px-4 py-2.5 rounded-2xl bg-white shadow-sticker -rotate-3 animate-float-slow">
                <div className="w-8 h-8 rounded-full bg-[#FFF1CC] flex items-center justify-center text-[#C87D18] font-bold text-xs">
                  $70+
                </div>
                <div className="leading-tight">
                  <div className="text-xs font-extrabold text-[#2B1F1B]">Under 20 lbs</div>
                  <div className="text-[11px] text-[#7D675E]">Full haircut*</div>
                </div>
              </div>

              {/* Floating Verified Sticker #2 */}
              <div className="hidden sm:flex items-center gap-2 absolute -right-4 bottom-16 px-3.5 py-2 rounded-2xl bg-[#1F6E78] text-white shadow-sticker rotate-2">
                <CheckCircle2 className="w-4 h-4 text-[#F7B94B] shrink-0" aria-hidden="true" />
                <div className="leading-tight">
                  <div className="text-xs font-bold">Bring rabies record</div>
                  <div className="text-[10px] text-[#D7F0F0]">Required at check-in</div>
                </div>
              </div>

              {/* Tiny playful soap bubble SVG */}
              <div
                className="pointer-events-none hidden sm:block absolute -top-5 right-10 w-10 h-10 rounded-full bg-[#E3F3F3]/80 border-2 border-white shadow-xs animate-float-bubble"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
