import { useState } from 'react';
import { Facebook, Instagram, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { PawBubbleLogo, type ShopStatus } from './BrandMark';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#faq', label: 'FAQ' },
  { href: '#visit', label: 'Visit' },
];

export function Header({ status }: { status: ShopStatus }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const dotColor =
    status.tone === 'open'
      ? 'bg-[#2F855A]'
      : status.tone === 'verify'
        ? 'bg-[#D97706]'
        : 'bg-[#C84726]';

  return (
    <header className="sticky top-0 z-40">
      {/* Slim Live Status Utility Bar */}
      <div className="bg-[#2B1F1B] text-[#FFF8F0] text-xs sm:text-[13px]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 truncate">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              {status.tone === 'open' && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ADE80] opacity-75" />
              )}
              <span className={`relative inline-flex rounded-full h-2 w-2 ${dotColor}`} />
            </span>
            <span className="font-semibold truncate">{status.label}</span>
            <span className="hidden sm:inline text-[#E8D7C8]">· {status.detail}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2 pr-2 border-r border-white/15">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Dirty Dog Grooming on Instagram"
                title="Instagram (@dirtydogclub)"
                className="text-[#F5EAE0] hover:text-[#F7B94B] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Dirty Dog Grooming on Facebook"
                title="Facebook (Dirty Dog Grooming)"
                className="text-[#F5EAE0] hover:text-[#F7B94B] transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <a
              href={BUSINESS.phoneTel}
              className="shrink-0 inline-flex items-center gap-1.5 font-semibold text-[#F7B94B] hover:text-[#FFF8F0] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className="bg-[#FFF8F0]/92 backdrop-blur-md border-b border-[#EBDCCB]"
        aria-label="Primary navigation"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 group shrink-0">
            <PawBubbleLogo className="w-10 h-10 transition-transform duration-300 group-hover:rotate-6" />
            <div className="leading-tight">
              <div className="font-display font-bold text-[18px] sm:text-[20px] text-[#2B1F1B] tracking-tight">
                Dirty Dog Grooming
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7D675E]">
                Rowland Heights, CA
              </div>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 rounded-full text-sm font-semibold text-[#5A463E] hover:text-[#2B1F1B] hover:bg-[#FCEEE0] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <a
              href={BUSINESS.phoneTel}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-bold text-[#2B1F1B] bg-[#FCEEE0] hover:bg-[#F6DFC7] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E05A37]" aria-hidden="true" />
              Call
            </a>
            <a
              href="#quote-composer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-[#E05A37] hover:bg-[#C84726] shadow-sm active:translate-y-0.5 transition-all"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Text / Book
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FCEEE0] text-[#2B1F1B] hover:bg-[#F6DFC7] transition-colors"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden border-t border-[#EBDCCB] bg-[#FFF8F0] px-4 py-4 shadow-warm">
            <div className="grid grid-cols-2 gap-2 mb-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-2.5 rounded-2xl text-sm font-semibold text-[#2B1F1B] bg-white border border-[#EFE1D3] hover:bg-[#FCEEE0] text-center transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={BUSINESS.phoneTel}
                className="inline-flex items-center justify-center gap-2 py-3 rounded-full text-sm font-bold text-[#2B1F1B] bg-[#FCEEE0]"
              >
                <Phone className="w-4 h-4 text-[#E05A37]" />
                Call Now
              </a>
              <a
                href="#quote-composer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 py-3 rounded-full text-sm font-bold text-white bg-[#E05A37]"
              >
                <MessageCircle className="w-4 h-4" />
                Text to Book
              </a>
            </div>
            <div className="grid grid-cols-2 gap-2.5 mt-2.5">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full text-xs font-bold text-[#2B1F1B] bg-white border border-[#EBDCCB]"
              >
                <Instagram className="w-3.5 h-3.5 text-[#DD2A7B]" aria-hidden="true" />
                {BUSINESS.instagramHandle}
              </a>
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full text-xs font-bold text-[#2B1F1B] bg-white border border-[#EBDCCB]"
              >
                <Facebook className="w-3.5 h-3.5 text-[#1877F2]" aria-hidden="true" />
                Facebook
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
