import { useState } from 'react';
import { ArrowUpRight, Camera, ExternalLink, Facebook, Instagram } from 'lucide-react';
import { BUSINESS, GALLERY_SLOTS } from '../data/business';

export function GallerySection() {
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  return (
    <section id="gallery" className="bg-[#FFF8F0] py-16 sm:py-22 relative scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#1F6E78] mb-2">
              From The Salon
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-[2.6rem] leading-[1.12] text-[#2B1F1B]">
              Real <span className="italic font-semibold text-[#E05A37]">Dirty Dog glow-ups</span>
            </h2>
            <p className="mt-3 text-[#5A463E] text-[15px]">
              Fresh trims, happy puppies, and walk-in paw care from our Rowland Heights regulars.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0 self-start md:self-auto">
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#FCEEE0] text-[#2B1F1B] border border-[#E6D4C2] text-sm font-bold transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#DD2A7B]" aria-hidden="true" />
              Instagram
            </a>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#FCEEE0] text-[#2B1F1B] border border-[#E6D4C2] text-sm font-bold transition-colors"
            >
              <Facebook className="w-4 h-4 text-[#1877F2]" aria-hidden="true" />
              Facebook
            </a>
            <a
              href={BUSINESS.yelpUrl.replace('/biz/', '/biz_photos/')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2B1F1B] hover:bg-[#46332C] text-[#FFF8F0] text-sm font-bold transition-colors"
            >
              More Photos on Yelp
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Polaroid-Style Photo Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_SLOTS.map((slot, idx) => {
            const showFallback = failedUrls[slot.id];
            const tiltClass = idx % 3 === 0 ? 'lg:-rotate-1' : idx % 3 === 2 ? 'lg:rotate-1' : '';

            return (
              <article
                key={slot.id}
                className={`group rounded-[24px] bg-white p-3.5 border border-[#EBDCCB] shadow-warm transition-all duration-300 hover:rotate-0 hover:-translate-y-1 flex flex-col ${tiltClass}`}
              >
                <a
                  href={slot.yelpPhotoPageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`relative block w-full aspect-[4/3] rounded-[18px] overflow-hidden ${slot.bgTint}`}
                >
                  {showFallback ? (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center p-5 border-2 border-dashed border-[#D9C4AF] rounded-[18px]">
                      <div
                        className={`w-11 h-11 rounded-2xl bg-white/85 flex items-center justify-center mb-2.5 shadow-xs ${slot.iconColor}`}
                      >
                        <Camera className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#5A463E]">
                        {slot.breedTag}
                      </span>
                      <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#1F6E78] bg-white px-3 py-1 rounded-full">
                        View on Yelp
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </div>
                  ) : (
                    <>
                      <img
                        src={slot.yelpImageUrl}
                        alt={slot.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setFailedUrls((prev) => ({ ...prev, [slot.id]: true }))}
                        className={`w-full h-full object-cover ${slot.objectPosition ?? 'object-center'} transition-transform duration-500 group-hover:scale-[1.03]`}
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-xs text-[10.5px] font-extrabold uppercase tracking-wider text-[#2B1F1B] shadow-xs">
                        {slot.breedTag}
                      </span>
                    </>
                  )}
                </a>

                <div className="pt-3 px-1 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[#2B1F1B] leading-snug">
                      {slot.slotLabel}
                    </div>
                    <p className="text-xs text-[#5A463E] mt-0.5 line-clamp-2 leading-relaxed">
                      “{slot.caption}”
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F4E8DC] text-[11px]">
                    <span className="text-[#7D675E] truncate">
                      {slot.attribution} · {slot.date}
                    </span>
                    <a
                      href={slot.yelpPhotoPageUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 inline-flex items-center gap-1 font-bold text-[#1F6E78] hover:underline"
                    >
                      Yelp
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Social Follow Strip */}
        <div className="mt-10 rounded-[28px] bg-white border border-[#EBDCCB] shadow-warm p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#E05A37]">
              Follow Along
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#2B1F1B] mt-0.5">
              See more fresh cuts &amp; shop updates
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 w-full lg:w-auto lg:min-w-[460px]">
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group/soc flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-[#FFF8F0] hover:bg-[#FCEEE0] border border-[#EBD6C0] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 leading-tight">
                  <div className="text-sm font-extrabold text-[#2B1F1B] truncate">
                    {BUSINESS.instagramHandle}
                  </div>
                  <div className="text-xs text-[#7D675E]">Instagram · Fresh trims</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#7D675E] group-hover/soc:text-[#2B1F1B] shrink-0" aria-hidden="true" />
            </a>

            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="group/soc flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-[#FFF8F0] hover:bg-[#FCEEE0] border border-[#EBD6C0] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shrink-0">
                  <Facebook className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 leading-tight">
                  <div className="text-sm font-extrabold text-[#2B1F1B] truncate">
                    {BUSINESS.facebookLabel}
                  </div>
                  <div className="text-xs text-[#7D675E]">Facebook · Updates &amp; page</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#7D675E] group-hover/soc:text-[#2B1F1B] shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
