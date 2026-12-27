import {RevealSection} from './MotionPrimitives';

const principles = [
  {
    number: '01',
    title: 'Transparent Diagnosis First',
    body: 'Technicians inspect feed pressure, inlet valves, filter stages, switches, and tubing in sequence so you understand the real cause before parts are replaced.',
  },
  {
    number: '02',
    title: 'Suitable Compatible Parts',
    body: 'Sediment filters, carbon blocks, membranes, and electrical spares are matched to your purifier model and water profile rather than one-size-fits-all swaps.',
  },
  {
    number: '03',
    title: 'Clear Estimates Before Work',
    body: 'We explain recommended repairs or cartridge changes and share expected costs upfront so you decide comfortably before work begins.',
  },
  {
    number: '04',
    title: 'Clean Kitchen Workmanship',
    body: 'Every visit concludes with line flushing, leak testing under operating pressure, and tidying up the counter or under-sink cabinet.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="surface-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <RevealSection className="lg:col-span-5">
            <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">
              Why Choose Auro Water Purifier Services
            </p>
            <h2 className="mt-2.5 text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#082036] dark:text-white">
              Methodical service built around safe drinking water.
            </h2>
            <p className="mt-5 max-w-[46ch] text-[15.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
              Water purifier upkeep should feel hygienic, honest, and easy to understand — with zero guesswork about
              why a component needs attention.
            </p>
          </RevealSection>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#d6e6ed] border-t border-b border-[#d6e6ed] dark:divide-[#1a3b59] dark:border-[#1a3b59]">
              {principles.map((item, idx) => (
                <RevealSection key={item.number} delay={idx * 0.05} className="py-7 sm:grid sm:grid-cols-12 sm:gap-6">
                  <div className="tabular-nums text-sm font-semibold text-[#0891b2] sm:col-span-2 dark:text-[#22d3ee]">
                    {item.number}
                  </div>
                  <div className="mt-1 sm:col-span-10 sm:mt-0">
                    <h3 className="text-[19px] font-bold tracking-[-0.015em] text-[#082036] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-[58ch] text-[15px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                      {item.body}
                    </p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
