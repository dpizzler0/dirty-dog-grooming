import { useState } from 'react';
import {
  Accessibility,
  AlertCircle,
  CreditCard,
  ExternalLink,
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { BUSINESS, HOURS } from '../data/business';

export function VisitMapSection({ todayIndex }: { todayIndex: number }) {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section id="visit" className="bg-[#FCEEE0] py-16 sm:py-22 relative scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#E05A37] mb-2">
            Visit &amp; Hours
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-[2.6rem] leading-[1.12] text-[#2B1F1B]">
            Easy to find in <span className="italic font-semibold text-[#1F6E78]">Puente Hills Town Center</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Address, CTAs & Map */}
          <div className="lg:col-span-7 rounded-[30px] bg-white border border-[#EBDCCB] shadow-warm-lg overflow-hidden flex flex-col">
            <div className="p-6 sm:p-7">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#FCEEE0] text-[#E05A37] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl text-[#2B1F1B]">
                    {BUSINESS.street}
                  </h3>
                  <p className="text-sm font-semibold text-[#5A463E]">{BUSINESS.cityStateZip}</p>
                  <p className="text-xs text-[#7D675E] mt-1">
                    {BUSINESS.plaza} · {BUSINESS.landmarkNote} · Plus Code: {BUSINESS.plusCode}
                  </p>
                </div>
              </div>

              {/* Accessibility & Payment Badges */}
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F4EC] text-[#2F855A] text-xs font-bold">
                  <Accessibility className="w-3.5 h-3.5" aria-hidden="true" />
                  Wheelchair-accessible entrance &amp; parking
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E3F3F3] text-[#1F6E78] text-xs font-bold">
                  <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
                  Credit, debit &amp; NFC accepted
                </span>
              </div>

              {/* Buttons */}
              <div className="grid sm:grid-cols-3 gap-2.5 mt-5">
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#E05A37] hover:bg-[#C84726] text-white text-sm font-bold transition-colors"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Google Maps
                </a>
                <a
                  href={BUSINESS.appleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#FCEEE0] hover:bg-[#F6DFC7] text-[#2B1F1B] text-sm font-bold transition-colors"
                >
                  Apple Maps
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS.phoneTel}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#1F6E78] hover:bg-[#17555D] text-white text-sm font-bold transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Interactive Map Area */}
            <div className="relative flex-1 min-h-[250px] bg-[#E3F3F3] bg-dots-teal border-t border-[#EFE0D0] flex items-center justify-center">
              {mapLoaded ? (
                <iframe
                  title="Map showing Dirty Dog Grooming at 17360 Colima Rd, Rowland Heights, CA 91748"
                  src={BUSINESS.mapEmbedUrl}
                  className="w-full h-full min-h-[260px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="text-center px-6 py-8">
                  <div className="w-12 h-12 rounded-full bg-white shadow-warm flex items-center justify-center mx-auto mb-3 text-[#E05A37]">
                    <MapPin className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="font-display font-bold text-lg text-[#2B1F1B]">
                    Colima Rd · Puente Hills Town Center
                  </div>
                  <p className="text-xs text-[#5A463E] mt-1 max-w-xs mx-auto">
                    Next to Marshalls in Rowland Heights. Load the interactive map below or open straight
                    in your maps app.
                  </p>
                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2B1F1B] hover:bg-[#46332C] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    Load Interactive Map
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right: Verified Hours Table */}
          <div className="lg:col-span-5 rounded-[30px] bg-white border border-[#EBDCCB] shadow-warm-lg p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <h3 className="font-display font-bold text-2xl text-[#2B1F1B] mb-1">Opening Hours</h3>
              <p className="text-xs text-[#7D675E] mb-4">
                Rowland Heights, CA (Pacific Time) · Holiday hours may vary
              </p>

              <ul className="divide-y divide-[#F2E5D7]">
                {HOURS.map((row) => {
                  const isToday = row.dayIndex === todayIndex;
                  return (
                    <li
                      key={row.day}
                      className={`py-3 px-3 -mx-3 rounded-xl flex flex-col gap-1 ${
                        isToday ? 'bg-[#FFF8F0] ring-1 ring-[#E8D2BC]' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className="flex items-center gap-2 font-bold text-[#2B1F1B]">
                          {row.day}
                          {isToday && (
                            <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E05A37] text-white">
                              Today
                            </span>
                          )}
                        </span>
                        <span
                          className={`font-semibold ${
                            row.status === 'closed'
                              ? 'text-[#A05A4A]'
                              : row.status === 'verify'
                                ? 'text-[#B87314]'
                                : 'text-[#2F855A]'
                          }`}
                        >
                          {row.display}
                        </span>
                      </div>
                      {row.note && (
                        <p className="text-[11px] leading-snug text-[#7D675E] flex items-start gap-1.5 mt-0.5">
                          <AlertCircle className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{row.note}</span>
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-[#F2E5D7]">
              <div className="rounded-2xl bg-[#FCEEE0] p-4">
                <div className="text-sm font-bold text-[#2B1F1B]">Quick reminder before heading out</div>
                <p className="text-xs text-[#5A463E] mt-1 leading-relaxed">
                  Call or text ahead for Saturday &amp; holiday hours, and remember your pup’s current
                  rabies record for check-in.
                </p>
                <div className="flex gap-2 mt-3">
                  <a
                    href={BUSINESS.phoneTel}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#E05A37] hover:bg-[#C84726] text-white text-xs font-bold transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    Call
                  </a>
                  <a
                    href="#quote-composer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-white text-[#2B1F1B] hover:bg-[#FFF8F0] text-xs font-bold border border-[#E6D4C2] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#1F6E78]" aria-hidden="true" />
                    Text
                  </a>
                </div>
                <div className="flex items-center justify-center gap-4 mt-3.5 pt-3 border-t border-[#EBD6C0] text-xs font-bold text-[#5A463E]">
                  <a
                    href={BUSINESS.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#2B1F1B] transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#DD2A7B]" aria-hidden="true" />
                    {BUSINESS.instagramHandle}
                  </a>
                  <span className="text-[#D4BBA4]" aria-hidden="true">·</span>
                  <a
                    href={BUSINESS.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#2B1F1B] transition-colors"
                  >
                    <Facebook className="w-3.5 h-3.5 text-[#1877F2]" aria-hidden="true" />
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
