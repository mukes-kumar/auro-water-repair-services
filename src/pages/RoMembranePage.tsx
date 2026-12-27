import {ServiceDetailTemplate} from '../components/ServiceDetailTemplate';
import {siteImages} from '../data/images';

export function RoMembranePage() {
  return (
    <ServiceDetailTemplate
      slug="/services/ro-membrane"
      seoTitle="RO Membrane Repair & Replacement | Performance Checks"
      seoDescription="Diagnose slow RO water output, altered taste, and reduced purification performance with pre-filter verification and compatible RO membrane replacement."
      eyebrow="RO Membrane Service"
      headline="RO membrane inspection and replacement — only when inspection confirms it."
      intro="The semi-permeable RO membrane is the primary purification barrier inside a reverse osmosis system, so it is often blamed the moment output slows down. In practice, clogged pre-filters, low booster pump pressure, or damaged housing seals can mimic membrane failure. We verify upstream components first so you never replace a healthy membrane unnecessarily."
      imageSrc={siteImages.roPureWater.src}
      imageAlt={siteImages.roPureWater.alt}
      bookingPreset="RO Membrane Repair & Replacement"
      ctaLabel="Book Membrane Check"
      whatsappMessage="Hello Auro Water Purifier Services, I need an RO Membrane inspection or replacement."
      sectionHeading="Symptoms that call for an RO membrane evaluation"
      sectionSubcopy="Slow output or declining water taste warrants checking raw supply pressure, upstream filters, and internal O-rings before assuming the membrane itself is finished."
      items={[
        {
          title: 'Very slow purified water output',
          possibleCauses: 'Mineral scaling, sediment fouling, weak booster pump pressure, or choked pre-carbon filter.',
          diagnosis: 'Checking pre-filter flow and booster pump delivery pressure first to isolate membrane restriction.',
        },
        {
          title: 'Declining purification performance',
          possibleCauses: 'Aged membrane sheet, torn internal seal, bypassed O-ring inside the housing, or high raw hardness.',
          diagnosis: 'Inspecting membrane housing caps, internal rubber seals, and output quality indicators where appropriate.',
        },
        {
          title: 'Excessive reject water ratio',
          possibleCauses: 'Partially blocked membrane pores or a mismatched/worn flow restrictor on the drain line.',
          diagnosis: 'Comparing purified flow against reject water flow to verify whether the restrictor or membrane is off-balance.',
        },
        {
          title: 'Salty, heavy, or metallic taste shift',
          possibleCauses: 'Degraded membrane rejection, internal bypass leakage, or post-carbon filter exhaustion.',
          diagnosis: 'Checking housing seal integrity alongside source water condition and post-filter status.',
        },
        {
          title: 'Tank takes hours to fill or never triggers cut-off',
          possibleCauses: 'Membrane output falling too low to build fill level quickly, or faulty auto-shutoff switch.',
          diagnosis: 'Separating pure-line delivery rate from float/high-pressure switch electrical testing.',
        },
        {
          title: 'Membrane fouled after skipped pre-filter care',
          possibleCauses: 'Chlorine exposure from exhausted carbon stages or silt passing through a bypassed sediment filter.',
          diagnosis: 'Inspecting upstream cartridges together so any new membrane is protected from immediate damage.',
        },
      ]}
      processHeading="Our membrane inspection and replacement process"
      processIntro="When a membrane genuinely requires replacement, careful sizing, seal checking, and flushing ensure reliable operation."
      processSteps={[
        {
          title: 'Pre-filter & pressure screening',
          detail: 'We verify inlet supply, sediment/carbon flow, and booster pump output so a starved membrane is not misdiagnosed.',
        },
        {
          title: 'Housing & seal inspection',
          detail: 'End caps, double O-rings, and the non-return check valve inside the membrane housing are examined for bypass cracks.',
        },
        {
          title: 'Spec & GPD matching',
          detail: 'Replacement membranes are matched to your housing size, pump flow capacity, and household water conditions.',
        },
        {
          title: 'Flow restrictor check & flush',
          detail: 'The reject-line flow restrictor is verified, the new element is flushed to drain, and joints are leak-tested under pressure.',
        },
      ]}
      componentsHeading="Key compatibility considerations for RO membranes"
      componentsIntro="Not all spiral-wound membranes perform identically across different pumps and raw water conditions."
      componentsList={[
        {
          name: 'GPD rating & housing length',
          detail: 'Matching the membrane capacity to your booster pump helps maintain proper back-pressure without overloading the motor.',
        },
        {
          name: 'Paired flow restrictor (FR)',
          detail: 'A clogged or incorrectly rated restrictor can cause excessive water waste or premature membrane scaling.',
        },
        {
          name: 'Upstream sediment & carbon health',
          detail: 'Chlorine degrades thin-film composite RO membranes rapidly; upstream protection is always reviewed alongside replacement.',
        },
        {
          name: 'Housing O-rings & check valves',
          detail: 'Even a brand-new membrane lets untreated water bypass if the housing O-ring is pinched, dry, or flat.',
        },
      ]}
      whenToCallHeading="When to schedule a professional membrane inspection"
      whenToCallItems={[
        'Flow remains barely a trickle even after upstream sediment filters are checked.',
        'Drinking water tastes noticeably saltier, heavier, or different than normal.',
        'Reject water runs heavily while the storage tank fills very slowly.',
        'Your purifier has been running on high-hardness borewell or tanker water without recent checks.',
        'You suspect water is leaking or bypassing inside the membrane housing cap.',
        'You want an honest evaluation before paying for a membrane swap.',
      ]}
      noteBox="Honest performance note: Severely fouled or torn RO membranes cannot generally be washed back to safe drinking-water reliability. Exact membrane life varies widely based on raw water hardness, chlorine exposure, pre-filter care, and daily usage."
      relatedServiceIds={['filter-replacement', 'ro-pump-repair', 'ro-repair']}
      faqs={[
        {
          question: 'Can a choked RO membrane be cleaned and reused?',
          answer: 'In most domestic purifiers, heavily scaled or physically damaged RO membranes cannot be restored reliably for safe drinking water. After ruling out pre-filter and pump issues, we advise honestly whether replacement is warranted.',
        },
        {
          question: 'Why do technicians check pre-filters before replacing a membrane?',
          answer: 'A clogged sediment or carbon filter starves the booster pump and causes the same slow output as a bad membrane. Also, placing a new membrane behind exhausted pre-filters shortens the new membrane’s service life.',
        },
        {
          question: 'Will any standard RO membrane fit my purifier?',
          answer: 'No. Standard residential housings vary by GPD rating, end-cap design, and proprietary twist-lock formats on certain models. We confirm compatibility before quoting or installing.',
        },
        {
          question: 'How long does an RO membrane last?',
          answer: 'There is no fixed guaranteed lifespan. Membrane life depends heavily on source water TDS/hardness, chlorine levels, daily litres used, pre-filter upkeep, and manufacturer guidance.',
        },
      ]}
    />
  );
}
