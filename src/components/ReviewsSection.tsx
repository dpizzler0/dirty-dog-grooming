import { useState } from 'react';
import { ExternalLink, Quote } from 'lucide-react';
import { BUSINESS, REVIEWS, type ReviewFilter } from '../data/business';
import { StarRow } from './BrandMark';

const FILTERS: Array<{ id: ReviewFilter; label: string }> = [
  { id: 'all', label: 'All Excerpts' },
  { id: 'gentle', label: 'Gentle Care' },
  { id: 'scheduling', label: 'Easy Booking' },
  { id: 'results', label: 'Coat & Results' },
  { id: 'yelp', label: 'Yelp' },
  { id: 'google', label: 'Google' },
];

export function ReviewsSection() {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const filtered = REVIEWS.filter((r) => {
    if (filter === 'all') return true;
    if (filter === 'yelp') return r.platform === 'Yelp';
    if (filter === 'google') return r.platform === 'Google';
    return r.tags.includes(filter);
  });

  return (
    <section id="reviews" className="bg-[#FCEEE0] py-16 sm:py-22 relative scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header + Score Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#E05A37] mb-2">
              Client Love
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-[2.6rem] leading-[1.12] text-[#2B1F1B]">
              Trusted by Rowland Heights{' '}
              <span className="italic font-semibold text-[#1F6E78]">regulars.</span>
            </h2>
            <p className="mt-3 text-[#5A463E] text-[15px]">
              Kind words from local pet parents on Yelp and Google.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={BUSINESS.yelpUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-[#EBDCCB] shadow-xs hover:border-[#E05A37] transition-colors"
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-bold text-xl text-[#2B1F1B]">
                    {BUSINESS.yelpRating}
                  </span>
                  <StarRow rating={5} size="w-3.5 h-3.5" />
                </div>
                <div className="text-[11.5px] font-semibold text-[#7D675E] flex items-center gap-1">
                  Yelp · {BUSINESS.yelpReviewCount} reviews
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </div>
              </div>
            </a>

            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-[#EBDCCB] shadow-xs hover:border-[#1F6E78] transition-colors"
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-bold text-xl text-[#2B1F1B]">
                    {BUSINESS.googleRating}
                  </span>
                  <StarRow rating={5} size="w-3.5 h-3.5" />
                </div>
                <div className="text-[11.5px] font-semibold text-[#7D675E] flex items-center gap-1">
                  Google · {BUSINESS.googleReviewCount} reviews
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#2B1F1B] text-[#FFF8F0]'
                    : 'bg-white/90 text-[#5A463E] hover:bg-white hover:text-[#2B1F1B]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Review Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((rev) => (
            <article
              key={rev.id}
              className="rounded-[24px] bg-white border border-[#EFE0D0] p-5 shadow-warm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <StarRow rating={rev.rating} size="w-3.5 h-3.5" />
                  <span
                    className={`text-[10.5px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      rev.platform === 'Yelp'
                        ? 'bg-[#FCEEE0] text-[#C84726]'
                        : 'bg-[#E3F3F3] text-[#1F6E78]'
                    }`}
                  >
                    {rev.platform}
                  </span>
                </div>

                <Quote className="w-4 h-4 text-[#DFC4A8] mb-1.5" aria-hidden="true" />
                <p className="text-[13.5px] leading-relaxed text-[#3F302A]">“{rev.excerpt}”</p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F4E8DC]">
                <div className="text-sm font-bold text-[#2B1F1B]">{rev.author}</div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#7D675E] mt-0.5">
                  <span>{rev.petDetail ?? 'Verified review'}</span>
                  <span>{rev.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[#7D675E]">
          Read more reviews on{' '}
          <a
            href={BUSINESS.yelpUrl}
            target="_blank"
            rel="noreferrer"
            className="font-bold text-[#C84726] hover:underline"
          >
            Yelp
          </a>{' '}
          and{' '}
          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="font-bold text-[#1F6E78] hover:underline"
          >
            Google Maps
          </a>
          .
        </p>
      </div>
    </section>
  );
}
