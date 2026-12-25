import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/business';

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#FFF8F0] py-16 sm:py-22 scroll-mt-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#1F6E78] mb-2">
            Frequently Asked Questions
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-[2.5rem] leading-[1.12] text-[#2B1F1B]">
            Before your pup’s <span className="italic font-semibold text-[#E05A37]">spa day</span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.question}
                className="rounded-[22px] bg-white border border-[#EBDCCB] shadow-xs overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FFFBF6] transition-colors"
                >
                  <span className="font-display font-bold text-[1.08rem] sm:text-[1.15rem] text-[#2B1F1B] leading-snug">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#E05A37] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-0 text-sm leading-relaxed text-[#5A463E]">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
