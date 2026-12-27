import {ServiceDetailTemplate} from '../components/ServiceDetailTemplate';
import {siteImages} from '../data/images';

export function RoPumpRepairPage() {
  return (
    <ServiceDetailTemplate
      slug="/services/ro-pump-repair"
      seoTitle="RO Pump & Electrical Repair | Booster Pump & SMPS"
      seoDescription="Safe diagnosis for RO booster pumps, SMPS power adapters, solenoid valves, float switches, and internal wiring by water purifier technicians."
      eyebrow="RO Pump & Electrical Repair"
      headline="Safe booster pump and electrical troubleshooting for RO purifiers."
      intro="An RO purifier combines pressurized water lines directly beside live electrical components — booster pumps, SMPS adapters, solenoid valves, UV ballasts, and tank float switches. Careful electrical testing isolates why your unit stays dead, cycles on and off, drains non-stop, or vibrates loudly, without risking shock or unnecessary part replacement."
      imageSrc={siteImages.roRepair.src}
      imageAlt={siteImages.roRepair.alt}
      bookingPreset="RO Pump & Electrical Repair"
      ctaLabel="Book Pump & Electrical Check"
      whatsappMessage="Hello Auro Water Purifier Services, I need help with RO Pump or Electrical Repair."
      sectionHeading="Electrical and pump issues we diagnose"
      sectionSubcopy="Electrical symptoms often overlap: a flickering purifier might stem from an unstable adapter, low inlet pressure tripping a switch, or a shorting solenoid coil."
      items={[
        {
          title: 'Low-pressure booster pump faults',
          possibleCauses: 'Worn diaphragm head, weak motor windings, airlocks, or clogged pre-filters starving the pump intake.',
          diagnosis: 'Checking pressure output, running sound, mounting vibration, and whether raw inlet water reaches the pump freely.',
        },
        {
          title: 'SMPS power adapter failures',
          possibleCauses: 'Power surges, moisture ingress, or ageing capacitors causing blank displays or voltage sag under load.',
          diagnosis: 'Measuring DC output voltage under actual pump load rather than trusting a lit indicator LED alone.',
        },
        {
          title: 'Solenoid valve (SV) sticking',
          possibleCauses: 'Mineral residue or worn coil preventing the valve from opening on start-up or closing cleanly at shutoff.',
          diagnosis: 'Checking electrical coil continuity and verifying full water shutoff once power disconnects.',
        },
        {
          title: 'Float switch & pressure switches',
          possibleCauses: 'Stuck tank float arms, worn high-pressure switches, or low-pressure cut-outs reacting to weak supply water.',
          diagnosis: 'Testing mechanical switch actuation and continuity so auto-cut shuts off the pump reliably when full.',
        },
        {
          title: 'UV ballast / lamp circuit faults',
          possibleCauses: 'Loose socket pins, ageing UV choke/ballast, or moisture corrosion inside older disinfection chambers.',
          diagnosis: 'Checking ballast output continuity and lamp status indicators on UV and RO+UV purifiers safely.',
        },
        {
          title: 'Internal wiring & connector wear',
          possibleCauses: 'Oxidized spade terminals, pinched harness wires, or damp insulation from earlier minor seepage.',
          diagnosis: 'Inspecting terminals visually, securing dry wire routing away from filter housings, and confirming snug crimps.',
        },
      ]}
      processHeading="Our safe electrical diagnostic sequence"
      processIntro="Electrical faults inside wet appliances require disciplined, dry isolation before replacing any pump or power board."
      processSteps={[
        {
          title: 'Visual safety & moisture check',
          detail: 'We disconnect power and check the cabinet for active leaks, damp connectors, or scorched adapter housings first.',
        },
        {
          title: 'Adapter & circuit load testing',
          detail: 'Input supply, SMPS DC output under load, UV ballast circuits, and switch continuity are verified in sequence.',
        },
        {
          title: 'Pump & valve pressure check',
          detail: 'We separate clogged-filter starvation from actual booster pump head wear or a sticking solenoid valve.',
        },
        {
          title: 'Approval, swap & auto-cut test',
          detail: 'Compatible replacement parts are fitted only after approval, then tested through a full run and tank-full shutoff cycle.',
        },
      ]}
      componentsHeading="Pump & electrical compatibility notes"
      componentsIntro="Matching voltage, amperage, and flow rating accurately prevents repeat adapter failures and noisy pump operation."
      componentsList={[
        {
          name: 'Booster pump rating (GPD & voltage)',
          detail: 'Domestic RO pumps commonly run on 24V or 36V DC and must match your membrane capacity and adapter amperage.',
        },
        {
          name: 'SMPS power supply amperage',
          detail: 'An undersized adapter overheats and drops voltage under load, shortening pump and solenoid valve life.',
        },
        {
          name: 'Solenoid & pressure switch specs',
          detail: 'Coil voltage and port sizing must match your unit’s hydraulic layout to seal reliably at shutoff.',
        },
        {
          name: 'Moisture protection & routing',
          detail: 'Keeping harnesses elevated and leak-free matters just as much as replacing a failed electrical part.',
        },
      ]}
      whenToCallHeading="When to call a professional for pump or electrical faults"
      whenToCallItems={[
        'The purifier trips your kitchen MCB/fuse or gives a faint tingling sensation when touched.',
        'You smell burnt plastic or hear crackling near the wall socket or SMPS adapter box.',
        'The booster pump runs abnormally hot, vibrates loudly, or hums without building water flow.',
        'The purifier repeatedly clicks on and off every few seconds during normal tank fill.',
        'Active water seepage has reached inside the rear electrical compartment.',
        'A UV alarm buzzer persists or indicator lights remain completely blank despite socket power.',
      ]}
      noteBox="Electrical safety reminder: Never open a plugged-in purifier cabinet with wet hands or inspect live SMPS wiring yourself. Switch off the wall socket first and schedule a trained technician."
      relatedServiceIds={['ro-repair', 'water-leakage', 'ro-membrane']}
      faqs={[
        {
          question: 'Why does my purifier turn on for a second and switch off immediately?',
          answer: 'Low raw supply pressure tripping the low-pressure switch, an unstable SMPS adapter sagging under load, or a shorting solenoid valve can all cause cycling. Load testing isolates the exact trigger.',
        },
        {
          question: 'Can a loud RO booster pump always be repaired?',
          answer: 'Not always. If noise comes from loose mounting grommets or trapped air, it often resolves cleanly. When internal diaphragm bearings wear severely, replacing the pump or pump head is generally more reliable.',
        },
        {
          question: 'My LED light is on, so does that mean the power adapter is healthy?',
          answer: 'Not necessarily. A failing adapter can sometimes light a small LED while dropping voltage the moment the booster pump tries to start. Testing voltage under load confirms actual adapter health.',
        },
        {
          question: 'Will a weak booster pump ruin a new RO membrane?',
          answer: 'Poor pump pressure reduces purified output and alters reject balance. Checking booster pump health before installing a new membrane helps ensure proper purification performance.',
        },
      ]}
    />
  );
}
