import { CalendarCheck2, ClipboardCheck, Sparkles } from 'lucide-react';
import { BUSINESS, VERIFIED_BREEDS } from '../data/business';

const STEPS = [
  {
    num: '01',
    title: 'Text or call to book',
    body: 'Call (626) 820-9032 or send a quick text with your dog’s breed, weight, and desired service. Just need nails? Walk right in during open hours.',
    icon: CalendarCheck2,
    chip: 'Fast text replies',
  },
  {
    num: '02',
    title: 'Check in with rabies record',
    body: 'Bring a current rabies vaccination record (required at check-in) and jot down any allergies, injuries, or shy areas on the intake form.',
    icon: ClipboardCheck,
    chip: 'Quick safety intake',
  },
  {
    num: '03',
    title: 'Relax — pickup in ~2 hrs',
    body: 'Errand-friendly inside Puente Hills Town Center (next to Marshalls!). Most single-dog sessions wrap up around 2 hours; multi-dog visits take 3–4 hours.',
    icon: Sparkles,
    chip: 'Clean & calm pup',
  },
];

export function VisitFlowSection() {
  return (
    <section className="bg-[#FCEEE0] py-16 sm:py-22 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Illustration */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-[32px] bg-[#FCEEE0] overflow-hidden border-4 border-white shadow-warm-lg">
              <img
                src="./assets/calm-care.jpg"
                alt="Freshly groomed Shih Tzu wearing a terracotta bandana beside a smiling Chihuahua in a teal towel"
                width={880}
                height={660}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover block"
              />
            </div>
          </div>

          {/* Right Steps */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#E05A37] mb-2">
              How A Visit Works
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-[2.5rem] leading-[1.12] text-[#2B1F1B]">
              Calm, simple, and{' '}
              <span className="italic font-semibold text-[#1F6E78]">zero stress</span> at drop-off.
            </h2>

            <div className="mt-8 space-y-4">
              {STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="rounded-[24px] bg-white border border-[#EFE0D0] p-5 flex items-start gap-4 shadow-warm"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-[#FFF1CC] text-[#B87314] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-extrabold text-[#E05A37] tracking-wider">
                          STEP {step.num}
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#E3F3F3] text-[#1F6E78]">
                          {step.chip}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-xl text-[#2B1F1B] mt-0.5">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#5A463E] mt-1">{step.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Breeds Strip */}
        <div className="mt-14 pt-8 border-t border-[#EBD6C0]">
          <div className="text-center text-xs font-extrabold uppercase tracking-[0.12em] text-[#7D675E] mb-4">
            Pups our {BUSINESS.name} regulars bring in
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {VERIFIED_BREEDS.map((breed) => (
              <span
                key={breed}
                className="px-4 py-2 rounded-full bg-white border border-[#EBD6C0] text-sm font-bold text-[#2B1F1B] shadow-xs"
              >
                {breed}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
