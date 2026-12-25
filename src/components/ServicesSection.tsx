import { useState } from 'react';
import { ArrowRight, Bath, Check, Feather, Heart, Scissors, Smile, Sparkles } from 'lucide-react';
import { SERVICES, type GroomingService, type ServiceCategory } from '../data/business';

const TABS: Array<{ id: ServiceCategory; label: string }> = [
  { id: 'all', label: 'All Services' },
  { id: 'full', label: 'Full Grooms & Baths' },
  { id: 'quick', label: 'Walk-In & Add-Ons' },
  { id: 'specialty', label: 'Puppies & Coats' },
];

function ServiceIcon({ name, accent }: { name: GroomingService['iconName']; accent: GroomingService['accent'] }) {
  const colorClasses =
    accent === 'terracotta'
      ? 'bg-[#FCEEE0] text-[#E05A37]'
      : accent === 'teal'
        ? 'bg-[#E3F3F3] text-[#1F6E78]'
        : 'bg-[#FFF1CC] text-[#B87314]';

  const iconProps = { className: 'w-6 h-6', strokeWidth: 2.1, 'aria-hidden': true as const };

  return (
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${colorClasses}`}>
      {name === 'scissors' && <Scissors {...iconProps} />}
      {name === 'bath' && <Bath {...iconProps} />}
      {name === 'heart' && <Heart {...iconProps} />}
      {name === 'sparkles' && <Sparkles {...iconProps} />}
      {name === 'feather' && <Feather {...iconProps} />}
      {name === 'smile' && <Smile {...iconProps} />}
    </div>
  );
}

export function ServicesSection({ onSelectService }: { onSelectService: (quoteOption: string) => void }) {
  const [activeTab, setActiveTab] = useState<ServiceCategory>('all');

  const visibleServices =
    activeTab === 'all' ? SERVICES : SERVICES.filter((s) => s.category === activeTab);

  return (
    <section id="services" className="bg-[#FCEEE0] py-16 sm:py-22 relative scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#E05A37] mb-2">
              Our Services
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-[2.6rem] leading-[1.12] text-[#2B1F1B]">
              Thoughtful grooming for every{' '}
              <span className="italic font-semibold text-[#1F6E78]">coat &amp; comfort level.</span>
            </h2>
            <p className="mt-3 text-[#5A463E] text-[15px] sm:text-base">
              Full haircuts, bath &amp; brush, puppy first-grooms, and walk-in nail care — handled calmly
              and tailored to your pup.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap lg:flex-nowrap gap-2 shrink-0" role="tablist" aria-label="Filter grooming services">
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#2B1F1B] text-[#FFF8F0] shadow-xs'
                      : 'bg-white/90 text-[#5A463E] hover:bg-white hover:text-[#2B1F1B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="group bg-white rounded-[28px] p-6 border border-[#F0DEC9] shadow-warm flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <ServiceIcon name={service.iconName} accent={service.accent} />
                  {service.badge && (
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                        service.accent === 'terracotta'
                          ? 'bg-[#FCEEE0] text-[#C84726]'
                          : service.accent === 'teal'
                            ? 'bg-[#E3F3F3] text-[#1F6E78]'
                            : 'bg-[#FFF1CC] text-[#9A5D0A]'
                      }`}
                    >
                      {service.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-[1.35rem] leading-snug text-[#2B1F1B]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A463E]">{service.description}</p>

                <ul className="mt-4 space-y-2">
                  {service.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13.5px] text-[#3F302A]">
                      <Check
                        className="w-4 h-4 text-[#2F855A] shrink-0 mt-0.5"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F3E6D8]">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-extrabold text-[#2B1F1B]">{service.priceLabel}</div>
                    <div className="text-[11.5px] text-[#7D675E] leading-snug mt-0.5">
                      {service.priceNote}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectService(service.quoteOption)}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#FFF8F0] hover:bg-[#E05A37] text-[#2B1F1B] hover:text-white border border-[#EBD6C0] hover:border-[#E05A37] text-sm font-bold transition-colors cursor-pointer"
                >
                  Build Quote Text
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
