import {ServiceDetailTemplate} from '../components/ServiceDetailTemplate';
import {siteImages} from '../data/images';

export function RoServicingPage() {
  return (
    <ServiceDetailTemplate
      slug="/services/ro-servicing"
      seoTitle="RO Water Purifier Servicing & Preventive Care | Auro"
      seoDescription="Schedule routine RO servicing for general inspection, internal cleaning, filter and membrane checks, leak testing, pump inspection, and upkeep advice."
      eyebrow="RO Water Purifier Servicing"
      headline="Preventive RO servicing that protects output, taste, and hygiene."
      intro="Waiting until a water purifier breaks down often strains booster pumps and lets worn pre-filters foul the RO membrane. Routine water purifier servicing checks cleanliness, filter loading, fittings, and electrical health in one visit — giving you honest recommendations suited to your household water source."
      imageSrc={siteImages.heroTechnician.src}
      imageAlt={siteImages.heroTechnician.alt}
      bookingPreset="RO Water Purifier Servicing"
      ctaLabel="Book RO Servicing"
      whatsappMessage="Hello Auro Water Purifier Services, I would like to book RO Water Purifier Servicing."
      sectionHeading="What a preventive servicing visit inspects"
      sectionSubcopy="Every household runs a different water source and daily volume. Checks are tailored to your purifier type (RO, UV, UF, or RO+UV) rather than forcing unnecessary parts swaps."
      items={[
        {
          title: 'Cabinet, mounting & external hygiene',
          possibleCauses: 'Dust buildup, kitchen grease, loose wall brackets, or dampness hiding behind the purifier cabinet.',
          diagnosis: 'Visual review of enclosure condition, wall anchor stability, faucet cleanliness, and safe cord routing.',
        },
        {
          title: 'Storage tank & accessible cleaning',
          possibleCauses: 'Gradual biofilm film, stale water smell, or fine mineral dust after long stretches of use.',
          diagnosis: 'Careful draining and cleaning of accessible tank interiors and dispensing spouts where the model permits.',
        },
        {
          title: 'Pre-filter & cartridge condition',
          possibleCauses: 'Silt loading from overhead tanks, pipe maintenance, or chlorine saturation from municipal supply.',
          diagnosis: 'Opening visible external pre-filter bowls (if installed) and checking pressure drop across upstream stages.',
        },
        {
          title: 'RO membrane & output balance',
          possibleCauses: 'Gradual mineral scaling affecting recovery rate, reject flow, and drinking water taste.',
          diagnosis: 'Checking steady faucet output, reject stream behaviour, and water quality characteristics where suited.',
        },
        {
          title: 'Joint, valve & drain line inspection',
          possibleCauses: 'Slow seepage around push-fit elbows, aged sump O-rings, or kinked reject water drain tubing.',
          diagnosis: 'Inspecting fittings under operating pressure and clearing sagging or obstructed drain routes.',
        },
        {
          title: 'Pump, SMPS & auto-cut check',
          possibleCauses: 'Overheating power adapters, loose wiring clips, buzzing pumps, or sticking float switches.',
          diagnosis: 'Confirming smooth start-up, clean tank-full shutoff, and dry electrical routing away from wet housings.',
        },
      ]}
      processHeading="Our routine servicing workflow"
      processIntro="A methodical servicing visit takes care of cleaning and preventive verification first, before recommending any optional replacements."
      processSteps={[
        {
          title: 'Power-off & baseline check',
          detail: 'We check current faucet output, pump sound, drain flow, and exterior fittings before isolating power and raw water.',
        },
        {
          title: 'Cleaning & filter inspection',
          detail: 'Accessible surfaces, faucet tips, and external pre-filter bowls are cleaned and inspected for heavy silt or wear.',
        },
        {
          title: 'Pressure & electrical checks',
          detail: 'Internal push-fit joints, valves, auto-cut float switches, and adapter connections are inspected for safety and leaks.',
        },
        {
          title: 'Service summary & upkeep advice',
          detail: 'We share clear observations about your purifier’s condition and note any parts worth watching — with zero forced upsells.',
        },
      ]}
      componentsHeading="Service considerations based on your water & usage"
      componentsIntro="There is no universal servicing calendar or automatic kit change that fits every kitchen."
      componentsList={[
        {
          name: 'Source water conditions',
          detail: 'Borewell, tanker, and blended municipal supplies carry very different silt and dissolved-solid loads.',
        },
        {
          name: 'External pre-filter bowl',
          detail: 'If fitted, inspecting the spun sediment candle early helps shield internal inline filters and the booster pump.',
        },
        {
          name: 'Daily household consumption',
          detail: 'Large families, shared flats, or office pantries cycle significantly more litres through filters than small homes.',
        },
        {
          name: 'Model-specific cleaning limits',
          detail: 'Sealed proprietary cartridges and UV chambers are inspected externally without forcing non-serviceable housings.',
        },
      ]}
      whenToCallHeading="Signs it is time to schedule routine RO servicing"
      whenToCallItems={[
        'Tank filling feels gradually slower than it did a few months ago.',
        'Drinking water tastes flat, stale, or slightly different even though the unit still runs.',
        'Visible brown silt shows inside a clear external pre-filter housing.',
        'You are restarting a purifier after a long trip, vacancy, or apartment plumbing work.',
        'Minor white mineral crust or dampness appears around external elbows or the faucet nut.',
        'You want an objective inspection before deciding whether to change any filters.',
      ]}
      checklistHeading="Additional checks completed where appropriate"
      checklistItems={[
        'Basic drinking water taste, odour, and clarity review suited to your purifier type',
        'Auto-shutoff / float switch operation test so the tank stops cleanly when full',
        'Drain line routing verification to prevent sagging kinks or splashback',
        'Honest notes on upcoming part compatibility so you can plan replacements smoothly',
      ]}
      relatedServiceIds={['filter-replacement', 'maintenance-plans', 'ro-membrane']}
      faqs={[
        {
          question: 'Why book RO servicing if water is still coming out of the tap?',
          answer: 'Pre-filters and seals wear gradually before a sudden stoppage happens. Routine inspection catches heavy silt loading, minor weeping, and tired auto-cut switches early, helping protect the RO membrane and booster pump.',
        },
        {
          question: 'Does a servicing visit automatically include new filter cartridges?',
          answer: 'No. We inspect the unit first and tell you which filters appear worn based on your model and water source. Replacement parts are installed only after you approve the estimate.',
        },
        {
          question: 'How frequently should a domestic water purifier be serviced?',
          answer: 'There is no single fixed interval for every household. Timing depends on your raw water quality, daily drinking-water usage, pre-filtration setup, purifier design, and the manufacturer’s recommendations.',
        },
        {
          question: 'Can servicing help after municipal pipe repairs or dusty overhead tank cleaning?',
          answer: 'Yes. Plumbing work and tank cleaning often release extra sediment and rust flakes into the supply line, which can quickly load pre-filters and restrict flow.',
        },
      ]}
    />
  );
}
