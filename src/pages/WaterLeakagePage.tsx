import {ServiceDetailTemplate} from '../components/ServiceDetailTemplate';
import {siteImages} from '../data/images';

export function WaterLeakagePage() {
  return (
    <ServiceDetailTemplate
      slug="/services/water-leakage"
      seoTitle="RO Water Leakage Repair | Valve, Tube & Housing Leaks"
      seoDescription="Fix dripping or leaking RO water purifiers safely. Accurate tracing for loose push-fit connectors, tubing, O-rings, filter housings, tanks, and valves."
      eyebrow="RO Water Leakage Repair"
      headline="Stop RO water leaks before they damage cabinets or reach power points."
      intro="A small drip inside an under-sink cabinet or behind a wall-mounted purifier rarely resolves on its own — over time it can swell wooden shelves, encourage mould, or reach electrical adapters. Our technicians dry the unit first and trace the exact leak origin under live operating pressure instead of blindly wrapping joints in tape."
      imageSrc={siteImages.roLeakage.src}
      imageAlt={siteImages.roLeakage.alt}
      bookingPreset="RO Water Leakage Repair"
      ctaLabel="Book Leakage Repair"
      whatsappMessage="Hello Auro Water Purifier Services, my water purifier is leaking water."
      sectionHeading="Where RO purifier water leaks usually begin"
      sectionSubcopy="Water runs downward along tubing and walls, so puddles rarely sit directly beneath the real leak. Diagnosis isolates the highest wet fitting first."
      items={[
        {
          title: 'Push-fit elbows, tees & tubing ends',
          possibleCauses: 'Scratched or angled tube ends, missing collet locking clips, or worn quick-connect gripping teeth.',
          diagnosis: 'Cutting tubing squarely, replacing fatigued push-fit connectors, and securing collet clips cleanly.',
        },
        {
          title: 'Filter housing sumps & O-rings',
          possibleCauses: 'Pinched, dry, or flattened rubber O-rings, cross-threaded bowls, or hairline neck cracks from over-tightening.',
          diagnosis: 'Opening the housing, cleaning sealing grooves, checking for cracks, and reseating properly lubricated O-rings.',
        },
        {
          title: 'Storage tank taps & bulkhead seals',
          possibleCauses: 'Worn dispensing tap washers, loose bulkhead lock nuts, or seam drips inside the storage chamber.',
          diagnosis: 'Drying the tank base thoroughly and monitoring fill levels and faucet joints over a full pressure cycle.',
        },
        {
          title: 'Inlet diverter valve & wall threads',
          possibleCauses: 'Weeping ball-valve stems, degraded thread tape, or vibration loosening the adapter at the cold-water tap.',
          diagnosis: 'Isolating supply, checking thread condition, and verifying leak-free sealing at full inlet pressure.',
        },
        {
          title: 'High-pressure back-feed leaks',
          possibleCauses: 'Weak non-return check valve or high building water pressure spiking once the tank auto-shuts off.',
          diagnosis: 'Watching fittings specifically after the purifier switches off, when static line pressure peaks.',
        },
        {
          title: 'Blocked or slipped drain tubing',
          possibleCauses: 'Sagging, clogged, or dislodged reject pipe forcing water back out near the sink or cabinet cutout.',
          diagnosis: 'Clearing drain routing obstructions and securing the discharge line neatly with proper slope.',
        },
      ]}
      processHeading="How we trace and repair water purifier leaks"
      processIntro="Stopping a leak permanently requires fixing the seal or fitting under real operating pressure — not masking it temporarily."
      processSteps={[
        {
          title: 'Safe isolation & drying',
          detail: 'We turn off power, close the inlet valve, and thoroughly dry internal trays, housings, and tubing so fresh drips stand out.',
        },
        {
          title: 'Highest-point leak trace',
          detail: 'Raw water is restored carefully while we watch every joint from the inlet valve through internal fittings and drain line.',
        },
        {
          title: 'Fitting, seal, or housing fix',
          detail: 'Worn connectors, pinched O-rings, damaged tube ends, or cracked housings are addressed with compatible replacements after approval.',
        },
        {
          title: 'Static & running pressure test',
          detail: 'Both active flow and tank-full shutoff pressure are observed to confirm joints stay dry before finishing the visit.',
        },
      ]}
      componentsHeading="Seal & fitting considerations during leak repair"
      componentsIntro="Exact replacement fittings vary between standard 1/4-inch push-fit systems, 3/8-inch lines, and brand-specific housings."
      componentsList={[
        {
          name: 'Food-grade RO tubing',
          detail: 'Scratched, kinked, or heat-stiffened tube ends cannot seal inside quick-connect collets and must be cut square or replaced.',
        },
        {
          name: 'Housing O-ring seals',
          detail: 'Matched strictly to sump groove diameter and thickness; over-tightening a bowl crushes the ring instead of sealing it.',
        },
        {
          name: 'Push-fit connectors & locking clips',
          detail: 'Standard elbows, tees, and check valves are verified for size and grip integrity rather than patched with adhesive.',
        },
        {
          name: 'Cracked plastic sumps or valves',
          detail: 'Hairline cracks worsen under nightly static water pressure and require replacement rather than temporary sealant.',
        },
      ]}
      whenToCallHeading="When to shut off the purifier and call a technician"
      whenToCallItems={[
        'Water drips near the SMPS power adapter, plug point, or internal electrical board.',
        'Moisture pools inside a wooden under-sink cabinet or runs down the kitchen wall.',
        'A plastic filter housing continues weeping even after hand-tightening.',
        'Leaking appears only overnight or right after the purifier turns off (static pressure leak).',
        'A push-fit elbow repeatedly pops loose when water pressure comes on.',
        'You suspect a hairline crack in the storage tank, valve body, or sump neck.',
      ]}
      noteBox="Immediate safety step: If you notice active dripping near a power socket or adapter, switch off the electrical wall switch and close the cold-water inlet valve right away until inspection."
      relatedServiceIds={['ro-repair', 'ro-installation', 'ro-pump-repair']}
      faqs={[
        {
          question: 'Why does my RO purifier leak only when the storage tank is full?',
          answer: 'Once the auto-cut shuts off active flow, static pressure builds up against every inlet valve, check valve, O-ring, and push-fit fitting. Minor seal weaknesses often reveal themselves only at shutoff.',
        },
        {
          question: 'Should I tighten a leaking plastic filter bowl harder with a wrench?',
          answer: 'No. Over-tightening frequently flattens the rubber O-ring or creates hairline cracks in the plastic housing neck. Opening, inspecting the seal groove, and reseating properly is much safer.',
        },
        {
          question: 'Can plumbing tape fix a leaking push-fit elbow?',
          answer: 'Not reliably. Push-fit fittings rely on an internal O-ring gripping a smooth, squarely cut tube end. Wrapping external tape hides the drip briefly without stopping internal pressure loss.',
        },
        {
          question: 'Do leaks always mean the whole purifier needs replacement?',
          answer: 'Usually not. Many leaks trace back to a single worn O-ring, scratched tube end, loose collet clip, or cracked connector — exact needs depend on inspecting the affected assembly.',
        },
      ]}
    />
  );
}
