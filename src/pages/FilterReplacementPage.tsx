import {ServiceDetailTemplate} from '../components/ServiceDetailTemplate';
import {siteImages} from '../data/images';

export function FilterReplacementPage() {
  return (
    <ServiceDetailTemplate
      slug="/services/filter-replacement"
      seoTitle="RO Filter Replacement | Sediment, Carbon, UV & UF"
      seoDescription="Compatible RO filter replacement for sediment, pre-carbon, post-carbon, RO membranes, UV lamps, and UF cartridges matched to your exact purifier model."
      eyebrow="RO Filter Replacement"
      headline="Compatible RO filter replacement matched to your model and water."
      intro="Every filtration stage inside a domestic purifier targets a different type of impurity — from coarse sand and chlorine to dissolved solids and microbial contaminants. Replacing only the cartridges that genuinely need attention, using compatible fitment for your model, protects drinking water quality and avoids wasting money on unnecessary kits."
      imageSrc={siteImages.roFilters.src}
      imageAlt={siteImages.roFilters.alt}
      bookingPreset="RO Filter Replacement"
      ctaLabel="Request Filter Replacement"
      whatsappMessage="Hello Auro Water Purifier Services, I would like to enquire about RO Filter Replacement."
      sectionHeading="Filtration stages and signs a cartridge needs checking"
      sectionSubcopy="Replacement timing is never one-size-fits-all. Cartridge life depends on raw water quality, sediment load, daily consumption, purifier design, and manufacturer recommendations."
      items={[
        {
          title: 'External & inline sediment filters',
          possibleCauses: 'Captures visible sand, mud, rust flakes, and suspended silt entering from the cold-water supply.',
          diagnosis: 'Watch for brown discoloration in clear pre-filter bowls, reduced flow pressure, or frequent airlocks.',
        },
        {
          title: 'Pre-carbon (activated carbon) filter',
          possibleCauses: 'Adsorbs chlorine, chemical odours, and organic taste compounds before water reaches the RO membrane.',
          diagnosis: 'Faint chlorine smell, slight taste shifts, or heavy upstream wear after prolonged household use.',
        },
        {
          title: 'Post-carbon / taste conditioner',
          possibleCauses: 'Polishes drinking water taste and odour right after the RO stage or inside the outlet path.',
          diagnosis: 'Flat, stale, or plastic-like aftertaste even when pre-filters and membrane flow look steady.',
        },
        {
          title: 'RO membrane element',
          possibleCauses: 'Semi-permeable spiral barrier reducing dissolved solids under booster pump pressure.',
          diagnosis: 'Evaluated when output remains very slow or water quality drops despite clean upstream pre-filters.',
        },
        {
          title: 'UV lamp & disinfection sleeve',
          possibleCauses: 'Ultraviolet light stage used in UV and RO+UV models to treat microbiological impurities.',
          diagnosis: 'Checked when a UV fault indicator blinks, the alarm beeps, or lamp continuity testing fails.',
        },
        {
          title: 'UF hollow-fibre & proprietary cartridges',
          possibleCauses: 'Ultrafiltration modules or brand-specific inline cartridges with twist-lock or snap-fit ports.',
          diagnosis: 'Verified against exact flow direction, port diameter, housing length, and model compatibility.',
        },
      ]}
      processHeading="How we handle compatible filter replacement"
      processIntro="Swapping a cartridge properly involves more than snapping in a cylinder — proper flushing and pressure checks matter just as much."
      processSteps={[
        {
          title: 'Model & stage verification',
          detail: 'We check your purifier’s internal layout, fitting sizes, and flow direction to match compatible cartridge specs.',
        },
        {
          title: 'Pre-replacement condition check',
          detail: 'Instead of changing every stage blindly, we inspect flow restriction and advise which filters genuinely warrant replacement.',
        },
        {
          title: 'Install & carbon dust flush',
          detail: 'New carbon cartridges are flushed outside the storage tank line first so fine black carbon dust never enters drinking water.',
        },
        {
          title: 'Leak & taste-line test',
          detail: 'All push-fit elbows, O-rings, and housing caps are observed under operating pressure before handing the unit back.',
        },
      ]}
      componentsHeading="Compatibility factors before swapping any cartridge"
      componentsIntro="Forcing an incorrect fitting or generic oversized cartridge into a compact cabinet can cause leaks or short-circuit filtration stages."
      componentsList={[
        {
          name: 'Flow direction & port sizing',
          detail: 'Inline filters require matching arrow orientation and tube diameter (commonly 1/4-inch push-fit or proprietary locks).',
        },
        {
          name: 'Pre-filter protection pairing',
          detail: 'Replacing an RO membrane without checking clogged sediment/carbon stages exposes the new element to rapid fouling.',
        },
        {
          name: 'Manufacturer proprietary formats',
          detail: 'Some modern purifiers use twist-off sealed cartridges rather than standard inline filters; availability varies by model.',
        },
        {
          name: 'Independent parts disclosure',
          detail: 'We explain whether compatible aftermarket or model-matched parts are quoted so you can decide clearly before installation.',
        },
      ]}
      whenToCallHeading="When to book a filter replacement check"
      whenToCallItems={[
        'External pre-filter bowl is heavily coated with dark silt or rust sediment.',
        'Drinking water tastes noticeably flat, chlorinated, earthy, or bitter.',
        'Faucet flow drops steadily even with the inlet valve fully open.',
        'A UV warning light or buzzer stays active on your purifier panel.',
        'You moved into a home with an older purifier whose last filter change is unknown.',
        'You want compatible replacement matched safely without risking cracked housings or leaks.',
      ]}
      noteBox="Honest replacement note: We do not promote fixed calendar-based replacement intervals because water hardness, municipal vs. borewell supply, daily usage, and purifier design differ widely across households."
      relatedServiceIds={['ro-membrane', 'ro-servicing', 'water-leakage']}
      faqs={[
        {
          question: 'How often do RO water purifier filters need to be replaced?',
          answer: 'There is no single fixed timetable that works for every home. Replacement depends on raw water quality, sediment load, daily water consumption, purifier model, and manufacturer recommendations.',
        },
        {
          question: 'Do I have to replace all filters at once?',
          answer: 'Not always. Sediment cartridges typically load up sooner than post-carbon stages or membranes. After inspecting your unit, we explain which stages actually need changing.',
        },
        {
          question: 'Why must new carbon filters be flushed before use?',
          answer: 'Fresh activated carbon naturally releases harmless fine carbon dust on the very first run. Flushing directs that initial water to the drain so the storage tank stays clean.',
        },
        {
          question: 'Do you claim to supply official manufacturer-authorized filters?',
          answer: 'No. As an independent service provider, we verify physical and functional compatibility for your model and disclose quoted part details before installation.',
        },
      ]}
    />
  );
}
