import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Info,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS, HISTORICAL_PRICING_REPORTS } from '../data/business';

const SERVICE_OPTIONS = [
  'Full grooming',
  'Bath and groom only',
  'Pet haircut',
  'Puppy grooming',
  'Walk-in nail trim & grind',
  'De-shedding / matting removal',
  'Pet haircut + teeth brushing',
];

const SIZE_OPTIONS = [
  { id: 'under20', label: 'Under 20 lbs', hint: 'Small' },
  { id: '20to45', label: '20–45 lbs', hint: 'Medium' },
  { id: 'over45', label: '45+ lbs', hint: 'Large' },
  { id: 'multiple', label: '2+ Dogs', hint: 'Group' },
];

const BREED_CHIPS = ['Poodle', 'Goldendoodle', 'Maltipoo', 'Shih Tzu', 'Chihuahua', 'Westie', 'Husky', 'Border Collie'];

const DAY_OPTIONS = ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Sunday', 'Saturday (confirm hours)'];

export function PricingQuoteSection({
  selectedService,
  onChangeService,
}: {
  selectedService: string;
  onChangeService: (service: string) => void;
}) {
  const [size, setSize] = useState('Under 20 lbs');
  const [breed, setBreed] = useState('');
  const [day, setDay] = useState('Tuesday');
  const [firstVisit, setFirstVisit] = useState(true);
  const [copied, setCopied] = useState(false);

  const breedText = breed.trim() ? breed.trim() : '[your dog’s breed]';
  const smsMessage = `Hi Dirty Dog Grooming! I’d like a quote & availability for ${selectedService} for my ${breedText} (${size}).${
    firstVisit ? ' This would be our first visit — I’ll bring a current rabies record.' : ''
  } Preferred day: ${day}. Thank you!`;

  const smsHref = `${BUSINESS.phoneSms}?&body=${encodeURIComponent(smsMessage)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(smsMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="pricing" className="bg-[#FFF8F0] py-16 sm:py-22 relative scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#1F6E78] mb-2">
            Pricing &amp; Booking
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-[2.6rem] leading-[1.12] text-[#2B1F1B]">
            Transparent quotes{' '}
            <span className="italic font-semibold text-[#E05A37]">in seconds.</span>
          </h2>
          <p className="mt-3 text-[#5A463E] text-[15px] sm:text-base">
            Because coat condition, size, and temperament shape every groom, call or send a quick text
            for an exact quote tailored to your dog.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-7 items-start">
          {/* Left: Verified Owner Quote + Historical Customer Reports */}
          <div className="lg:col-span-5 space-y-5">
            {/* Highlighted Official Owner Quote Card */}
            <div className="rounded-[28px] bg-[#1F6E78] text-white p-6 sm:p-7 shadow-warm-lg relative overflow-hidden">
              <div
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-white/10"
                aria-hidden="true"
              />
              <div className="relative">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7B94B] text-[#2B1F1B] text-[11px] font-extrabold uppercase tracking-wide">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  Owner Starting Quote
                </span>
                <div className="mt-4 font-display font-bold text-4xl sm:text-[2.8rem] leading-none">
                  $70–$75
                </div>
                <div className="mt-1.5 text-base font-bold text-[#E3F3F3]">
                  Dogs under 20 lbs · Full Haircut
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#E3F3F3]/95">
                  Includes nail trim, ear cleaning &amp; anal gland expression. Final price may vary
                  based on coat condition and pet temperament.
                </p>
                <div className="mt-4 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-[#D3ECEE]">
                  <span>Starting quote · Eva S., Owner</span>
                  <a
                    href={BUSINESS.yelpUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#F7B94B] hover:underline"
                  >
                    Read on Yelp
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Historical Customer-Reported Totals */}
            <div className="rounded-[28px] bg-white border border-[#EBDCCB] p-6 shadow-warm">
              <div className="flex items-start gap-2.5 mb-4">
                <Info className="w-4 h-4 text-[#E05A37] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display font-bold text-lg text-[#2B1F1B] leading-snug">
                    Recent Customer Examples
                  </h3>
                  <p className="text-xs text-[#7D675E] mt-0.5">
                    Sample totals from past visits — call or text for an exact quote.
                  </p>
                </div>
              </div>

              <div className="divide-y divide-[#F2E5D7]">
                {HISTORICAL_PRICING_REPORTS.slice(1).map((row) => (
                  <div key={row.source} className="py-3 first:pt-1 last:pb-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-bold text-[#2B1F1B]">{row.pet}</span>
                      <span className="text-sm font-extrabold text-[#E05A37] shrink-0">{row.amount}</span>
                    </div>
                    <div className="text-xs text-[#5A463E] mt-0.5">{row.service}</div>
                    <div className="text-[11px] text-[#7D675E] mt-0.5">{row.source}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment & Prep Card */}
            <div className="rounded-2xl bg-[#FCEEE0] border border-[#F0D9C0] p-4 flex items-start gap-3 text-sm text-[#3F302A]">
              <ShieldCheck className="w-5 h-5 text-[#2F855A] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <div className="font-bold text-[#2B1F1B]">Good to know before check-in</div>
                <p className="text-xs leading-relaxed text-[#5A463E]">
                  {BUSINESS.vaccineRequirement} Credit cards, debit cards, and NFC mobile payments are
                  accepted.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive SMS / Call Quote Composer */}
          <div
            id="quote-composer"
            className="lg:col-span-7 rounded-[32px] bg-white border border-[#EBDCCB] shadow-warm-lg p-6 sm:p-8 scroll-mt-28"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <h3 className="font-display font-bold text-2xl text-[#2B1F1B]">
                  Quick Quote &amp; Text-to-Book Builder
                </h3>
                <p className="text-sm text-[#5A463E] mt-1">
                  Booking by text is quick and easy — build your message and send it straight to{' '}
                  <strong className="text-[#2B1F1B]">{BUSINESS.phoneDisplay}</strong>.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F4EC] text-[#2F855A] text-xs font-bold">
                ~10 min Yelp response
              </span>
            </div>

            <div className="space-y-5">
              {/* Service Select */}
              <div>
                <label
                  htmlFor="service-select"
                  className="block text-xs font-extrabold uppercase tracking-[0.08em] text-[#5A463E] mb-2"
                >
                  1. Pick a service
                </label>
                <select
                  id="service-select"
                  value={selectedService}
                  onChange={(e) => onChangeService(e.target.value)}
                  className="w-full rounded-2xl border border-[#DFCBB6] bg-[#FFF8F0] px-4 py-3 text-sm font-semibold text-[#2B1F1B] focus:outline-none focus:ring-2 focus:ring-[#E05A37]"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Size Selector */}
              <div>
                <span className="block text-xs font-extrabold uppercase tracking-[0.08em] text-[#5A463E] mb-2">
                  2. Approximate dog size
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SIZE_OPTIONS.map((opt) => {
                    const active = size === opt.label;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSize(opt.label)}
                        className={`rounded-2xl px-3 py-2.5 text-center border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#2B1F1B] border-[#2B1F1B] text-[#FFF8F0]'
                            : 'bg-[#FFF8F0] border-[#E8D6C3] text-[#2B1F1B] hover:border-[#E05A37]'
                        }`}
                      >
                        <div className="text-xs font-extrabold">{opt.label}</div>
                        <div className={`text-[11px] ${active ? 'text-[#EBD6C0]' : 'text-[#7D675E]'}`}>
                          {opt.hint}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Breed Input + Verified Quick Chips */}
              <div>
                <label
                  htmlFor="breed-input"
                  className="block text-xs font-extrabold uppercase tracking-[0.08em] text-[#5A463E] mb-2"
                >
                  3. Breed (or tap a popular one)
                </label>
                <input
                  id="breed-input"
                  type="text"
                  value={breed}
                  onChange={(e) => setBreed(e.target.value)}
                  placeholder="e.g., Maltipoo, Shih Tzu, Husky..."
                  className="w-full rounded-2xl border border-[#DFCBB6] bg-[#FFF8F0] px-4 py-3 text-sm font-medium text-[#2B1F1B] placeholder:text-[#9A8478] focus:outline-none focus:ring-2 focus:ring-[#E05A37]"
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {BREED_CHIPS.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBreed(b)}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        breed === b
                          ? 'bg-[#FCEEE0] border-[#E05A37] text-[#C84726]'
                          : 'bg-white border-[#EBDCCB] text-[#5A463E] hover:bg-[#FCEEE0]'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Day + First Visit */}
              <div className="grid sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label
                    htmlFor="day-select"
                    className="block text-xs font-extrabold uppercase tracking-[0.08em] text-[#5A463E] mb-2"
                  >
                    4. Preferred day
                  </label>
                  <select
                    id="day-select"
                    value={day}
                    onChange={(e) => setDay(e.target.value)}
                    className="w-full rounded-2xl border border-[#DFCBB6] bg-[#FFF8F0] px-4 py-3 text-sm font-semibold text-[#2B1F1B] focus:outline-none focus:ring-2 focus:ring-[#E05A37]"
                  >
                    {DAY_OPTIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex items-center gap-2.5 rounded-2xl border border-[#E8D6C3] bg-[#FFF8F0] px-4 py-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={firstVisit}
                    onChange={(e) => setFirstVisit(e.target.checked)}
                    className="w-4 h-4 accent-[#E05A37]"
                  />
                  <span className="text-sm font-semibold text-[#2B1F1B]">First visit (add rabies reminder)</span>
                </label>
              </div>

              {/* Live Message Preview */}
              <div className="rounded-2xl bg-[#FFF8F0] border border-dashed border-[#DFC4A8] p-4">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#7D675E]">
                    Ready-to-send text preview
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1F6E78] hover:text-[#17555D] cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied!' : 'Copy text'}
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-[#2B1F1B]">{smsMessage}</p>
              </div>

              {/* Action Buttons */}
              <div className="grid sm:grid-cols-3 gap-2.5 pt-1">
                <a
                  href={smsHref}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-[#E05A37] hover:bg-[#C84726] text-white text-sm font-bold shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Send Text
                </a>
                <a
                  href={BUSINESS.phoneTel}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-[#1F6E78] hover:bg-[#17555D] text-white text-sm font-bold transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Call Shop
                </a>
                <a
                  href={BUSINESS.yelpUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-[#FCEEE0] hover:bg-[#F6DFC7] text-[#2B1F1B] text-sm font-bold transition-colors"
                >
                  Yelp Quote
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
              <p className="text-[11.5px] text-center text-[#7D675E]">
                Opens your Messages app ready to send to {BUSINESS.phoneDisplay}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
