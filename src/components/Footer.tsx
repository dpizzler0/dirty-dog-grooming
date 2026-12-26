import { ExternalLink, Facebook, Instagram, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { PawBubbleLogo } from './BrandMark';

export function Footer() {
  return (
    <footer className="bg-[#2B1F1B] text-[#F5EAE0] pt-14 pb-28 md:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <PawBubbleLogo className="w-10 h-10" />
              <div>
                <div className="font-display font-bold text-xl text-white">{BUSINESS.name}</div>
                <div className="text-xs text-[#E8D4C2]">
                  {BUSINESS.plaza} · Rowland Heights, CA
                </div>
              </div>
            </div>
            <p className="text-sm text-[#D7C3B2] max-w-md leading-relaxed">
              Women-owned neighborhood pet groomer offering full grooming, bath &amp; brush, puppy
              first-grooms, de-shedding, and walk-in nail trimming &amp; grinding.
            </p>
            <p className="text-xs text-[#C7B09E] mt-2">
              Serving Rowland Heights, Puente Hills, Hacienda Heights, Walnut &amp; Diamond Bar.
            </p>
            <div className="flex flex-wrap gap-2.5 mt-5">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/18 border border-white/15 text-xs font-bold text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#F7B94B]" aria-hidden="true" />
                {BUSINESS.instagramHandle}
              </a>
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/18 border border-white/15 text-xs font-bold text-white transition-colors"
              >
                <Facebook className="w-4 h-4 text-[#7BB8FF]" aria-hidden="true" />
                Facebook
              </a>
            </div>
          </div>

          <div>
            <div className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#F7B94B] mb-3">
              Explore
            </div>
            <ul className="space-y-2 text-sm text-[#E5D4C5]">
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing &amp; Quote</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#visit" className="hover:text-white transition-colors">Visit &amp; Hours</a></li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#F7B94B] mb-3">
              Contact
            </div>
            <ul className="space-y-2.5 text-sm text-[#E5D4C5]">
              <li>
                <a href={BUSINESS.phoneTel} className="hover:text-white font-semibold">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="text-xs text-[#D7C3B2] leading-relaxed">
                {BUSINESS.street}
                <br />
                {BUSINESS.cityStateZip}
              </li>
              <li>
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#F7B94B]" aria-hidden="true" />
                  Instagram ({BUSINESS.instagramHandle})
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Facebook className="w-3.5 h-3.5 text-[#7BB8FF]" aria-hidden="true" />
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.yelpUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  Yelp ({BUSINESS.yelpRating}★ · {BUSINESS.yelpReviewCount})
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  Google Maps ({BUSINESS.googleRating}★ · {BUSINESS.googleReviewCount})
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#C7B09E]">
          <span>
            © 2026 {BUSINESS.name} · {BUSINESS.fullAddress}
          </span>
          <span>Hours &amp; pricing may vary — call {BUSINESS.phoneDisplay} to confirm.</span>
        </div>
      </div>
    </footer>
  );
}

export function MobileActionBar() {
  return (
    <div
      className="fixed bottom-3 inset-x-3 z-50 md:hidden rounded-full bg-[#2B1F1B]/95 backdrop-blur-md p-1.5 shadow-warm-lg border border-white/10 grid grid-cols-3 gap-1.5"
      role="navigation"
      aria-label="Quick actions"
    >
      <a
        href={BUSINESS.phoneTel}
        className="inline-flex items-center justify-center gap-1.5 py-3 rounded-full bg-[#E05A37] text-white text-xs font-extrabold"
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        Call
      </a>
      <a
        href="#quote-composer"
        className="inline-flex items-center justify-center gap-1.5 py-3 rounded-full bg-[#1F6E78] text-white text-xs font-extrabold"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        Text Book
      </a>
      <a
        href={BUSINESS.googleMapsUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center gap-1.5 py-3 rounded-full bg-white/12 text-[#FFF8F0] text-xs font-extrabold"
      >
        <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
        Directions
      </a>
    </div>
  );
}
