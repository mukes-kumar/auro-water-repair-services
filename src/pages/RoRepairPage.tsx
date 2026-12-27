import {ServiceDetailTemplate} from '../components/ServiceDetailTemplate';
import {siteImages} from '../data/images';

export function RoRepairPage() {
  return (
    <ServiceDetailTemplate
      slug="/services/ro-repair"
      seoTitle="RO Water Purifier Repair | Troubleshooting & Service"
      seoDescription="Book RO water purifier repair for slow flow, no-power faults, continuous draining, leakage, unusual pump noise, auto-cut issues, and taste changes."
      eyebrow="RO Water Purifier Repair"
      headline="RO water purifier repair built on step-by-step diagnosis."
      intro="When your RO purifier stops turning on, delivers a weak trickle, wastes reject water non-stop, or leaves drinking water tasting off, replacing random parts rarely fixes the root problem. Our technicians inspect water supply, filters, electrical components, and valves in sequence so you understand the actual fault before approving any repair."
      imageSrc={siteImages.roRepair.src}
      imageAlt={siteImages.roRepair.alt}
      bookingPreset="RO Water Purifier Repair"
      ctaLabel="Book RO Repair"
      whatsappMessage="Hello Auro Water Purifier Services, I need help with RO Water Purifier Repair."
      sectionHeading="Common RO purifier faults and possible causes"
      sectionSubcopy="Different internal failures often produce the exact same symptom. The exact fault and any replacement requirement depend on your purifier model, source water, and on-site inspection."
      items={[
        {
          title: 'RO purifier not turning on',
          possibleCauses: 'Dead wall socket, failed SMPS power adapter, loose terminal wire, tripped fuse, or PCB/switch fault.',
          diagnosis: 'Testing outlet power, adapter DC output under load, power cord continuity, and control switch connections.',
        },
        {
          title: 'Purifier not producing drinking water',
          possibleCauses: 'Closed diverter valve, severely choked pre-filter, trapped airlock, jammed solenoid valve, or low pump pressure.',
          diagnosis: 'Tracing water entry from the raw inlet tap through pre-filters, solenoid valve, pump head, and membrane inlet.',
        },
        {
          title: 'Very slow water flow or tank fill',
          possibleCauses: 'Blocked sediment/carbon cartridges, mineral-scaled RO membrane, low raw supply pressure, weak pump, or kinked tube.',
          diagnosis: 'Comparing raw supply pressure, booster pump output, and the purified-to-reject flow balance.',
        },
        {
          title: 'Continuous reject water draining',
          possibleCauses: 'Stuck float or high-pressure switch, solenoid valve failing to seal, faulty flow restrictor, or fouled membrane.',
          diagnosis: 'Testing whether the auto-shutoff cuts power cleanly and whether the valve stops flow completely when off.',
        },
        {
          title: 'Internal or under-sink water leakage',
          possibleCauses: 'Loose push-fit tubing, brittle O-ring seals, hairline filter sump crack, or leaking tank bulkhead fitting.',
          diagnosis: 'Drying housings and joints first, then observing fittings under normal operating pressure to pinpoint the source.',
        },
        {
          title: 'Loud humming, rattling, or pump noise',
          possibleCauses: 'Air trapped in the pump head, loose vibration grommets, dry-running from weak inlet water, or worn diaphragm.',
          diagnosis: 'Verifying steady raw feed supply, checking bracket tightness, and listening for internal pump head wear.',
        },
        {
          title: 'Auto-cut / tank-full shutoff failure',
          possibleCauses: 'Misaligned float switch arm inside the storage tank, worn high-pressure switch, or leaking non-return valve.',
          diagnosis: 'Manually exercising switch trigger travel and checking electrical cut-off continuity as water reaches full level.',
        },
        {
          title: 'Unusual taste, odour, or cloudiness',
          possibleCauses: 'Exhausted carbon filters, stagnant storage tank, compromised membrane seal, or raw water supply fluctuations.',
          diagnosis: 'Reviewing cartridge age/condition, checking tank hygiene, and assessing membrane output characteristics.',
        },
        {
          title: 'Indicator lights blinking or UV warning',
          possibleCauses: 'UV lamp end-of-life, loose UV ballast connector, or model-specific filter warning sensor alert.',
          diagnosis: 'Checking ballast supply, UV quartz sleeve alignment, and model-specific error indications.',
        },
      ]}
      processHeading="How our RO repair inspection works"
      processIntro="A structured diagnosis avoids unnecessary cartridge swaps and helps explain why a repair or replacement part is recommended."
      processSteps={[
        {
          title: 'Symptom & model review',
          detail: 'We note your purifier brand, model, type (RO, UV, UF, or RO+UV), water source, and when the issue started.',
        },
        {
          title: 'Supply & stage tracing',
          detail: 'Raw inlet flow, external pre-filter condition, power adapter output, and internal valves are checked step by step.',
        },
        {
          title: 'Findings & estimate approval',
          detail: 'Before replacing any component, we explain the confirmed fault, compatible part options, and expected cost for approval.',
        },
        {
          title: 'Repair, flush & live test',
          detail: 'After completing the approved fix, the unit is flushed, run under pressure, and checked for steady flow, auto-cut, and leaks.',
        },
      ]}
      componentsHeading="Components commonly evaluated during RO repair"
      componentsIntro="Availability and exact fitment depend on your purifier brand and cabinet design. We verify specifications before sourcing or installing any part."
      componentsList={[
        {
          name: 'Sediment & carbon inline filters',
          detail: 'Often checked first when output drops, as blocked pre-filters mimic membrane or booster pump failure.',
        },
        {
          name: 'SMPS adapter & solenoid valve',
          detail: 'Frequently responsible for dead units, flickering indicators, or valves that fail to close on shutoff.',
        },
        {
          name: 'RO membrane & flow restrictor',
          detail: 'Paired together to balance purified output and reject drainage according to your pump and model rating.',
        },
        {
          name: 'Float switch & non-return valve',
          detail: 'Small mechanical parts that control tank-full shutoff and prevent reverse water seepage into the housing.',
        },
      ]}
      whenToCallHeading="When to call an RO repair technician"
      whenToCallItems={[
        'Water is dripping near the SMPS adapter, wall power socket, or internal wiring harness.',
        'The reject pipe keeps draining for hours even when the storage tank is completely full.',
        'The purifier makes loud knocking, grinding, or repeated cycling sounds while running.',
        'Drinking water remains unusually slow, cloudy, or off-tasting after basic inlet valve checks.',
        'Your unit turns off abruptly, shows persistent warning indicators, or has no power at all.',
        'You are uncomfortable opening pressurized push-fit tubing or electrical compartments safely.',
      ]}
      noteBox="Independent service disclosure: Auro Water Purifier Services is an independent repair and maintenance provider, not an official manufacturer or authorized brand service centre. Repair outcomes and part requirements vary by model and inspection; no universal repair guarantee or flat-rate price is assumed before diagnosis."
      relatedServiceIds={['ro-pump-repair', 'water-leakage', 'filter-replacement']}
      faqs={[
        {
          question: 'Can a single symptom like slow water flow have multiple causes?',
          answer: 'Yes. On one purifier slow flow comes from a silt-choked pre-filter, while on another it stems from low inlet water pressure, a tired booster pump, or a fouled RO membrane. On-site inspection confirms the real fault.',
        },
        {
          question: 'Should I switch off a leaking or continuously running RO purifier?',
          answer: 'Yes. Switch off the electrical socket and turn off the raw water inlet valve until a technician checks the fitting, seal, or auto-shutoff switch so water is not wasted and moisture stays away from electrical parts.',
        },
        {
          question: 'Will you replace parts without asking me first?',
          answer: 'No. We explain what our inspection found, list any compatible component options, and wait for your approval before installing replacement parts.',
        },
        {
          question: 'Do you repair both wall-mounted and under-sink RO purifiers?',
          answer: 'Yes, we inspect wall-mounted and under-sink RO, UV, UF, and RO+UV units. Specific part compatibility depends on your exact model and housing design.',
        },
      ]}
    />
  );
}
