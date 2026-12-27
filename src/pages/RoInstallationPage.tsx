import {ServiceDetailTemplate} from '../components/ServiceDetailTemplate';
import {siteImages} from '../data/images';

export function RoInstallationPage() {
  return (
    <ServiceDetailTemplate
      slug="/services/ro-installation"
      seoTitle="RO Installation & Uninstallation | Wall & Under-Sink"
      seoDescription="Book neat wall-mounted or under-sink RO water purifier installation, uninstallation, relocation, shifting reinstallation, and post-setup leak testing."
      eyebrow="RO Installation & Uninstallation"
      headline="Clean water purifier installation, relocation, and leak testing."
      intro="Proper installation sets the foundation for leak-free, quiet performance and easy filter servicing later. Whether you are mounting a new wall unit, fitting an under-sink purifier inside modular cabinetry, or carefully uninstalling your system before shifting homes, our technicians handle inlet connections, power safety checks, drain routing, and live pressure testing."
      imageSrc={siteImages.roInstallation.src}
      imageAlt={siteImages.roInstallation.alt}
      bookingPreset="RO Installation & Uninstallation"
      ctaLabel="Book Installation"
      whatsappMessage="Hello Auro Water Purifier Services, I need help with RO Installation or Uninstallation."
      sectionHeading="Installation, shifting, and reinstallation services"
      sectionSubcopy="Kitchen plumbing, wall materials, and water pressure vary from home to home. Exact mounting hardware and fittings depend on your purifier model and site conditions."
      items={[
        {
          title: 'New RO purifier installation',
          possibleCauses: 'First-time setup requiring diverter valve connection, tubing routing, cartridge flushing, and test fill.',
          diagnosis: 'Checking cold-water thread size, nearby power socket splash safety, and accessible mounting clearance.',
        },
        {
          title: 'Wall-mounted purifier installation',
          possibleCauses: 'Level wall anchoring beside or above the sink with clean, concealed supply and drain tubing.',
          diagnosis: 'Confirming tile/masonry stability, bracket spacing, and clear space below the unit for future servicing.',
        },
        {
          title: 'Under-sink RO installation',
          possibleCauses: 'Discreet cabinet mounting paired with a dedicated countertop drinking faucet where the model supports it.',
          diagnosis: 'Verifying cabinet depth, drilling permission for the faucet hole, and dry separation from electrical outlets.',
        },
        {
          title: 'Uninstallation for shifting',
          possibleCauses: 'Protecting fragile housings, tubes, and diverter fittings during a home move or kitchen renovation.',
          diagnosis: 'Draining residual water cleanly, capping tubing ends, and labelling fittings so reinstallation is straightforward.',
        },
        {
          title: 'Reinstallation after relocation',
          possibleCauses: 'New apartments often have different raw water supply pressure, pipe threads, or TDS conditions.',
          diagnosis: 'Inspecting transit condition, checking pre-filter cleanliness after dry storage, and testing live flow.',
        },
        {
          title: 'External pre-filter & drain setup',
          possibleCauses: 'Adding or relocating a sediment bowl and securing reject tubing so it drains cleanly without sagging.',
          diagnosis: 'Mounting external housings accessibly and avoiding sharp bends, kinks, or sink splashback.',
        },
      ]}
      processHeading="How we complete a neat, leak-free installation"
      processIntro="Rushed mounting often causes humming walls, pinched tubes, or hidden under-sink drips weeks later."
      processSteps={[
        {
          title: 'Site & safety assessment',
          detail: 'We inspect the cold-water supply point, wall or cabinet surface, drain path, and distance to a safe power socket.',
        },
        {
          title: 'Mounting & plumbing setup',
          detail: 'Brackets are anchored level, the inlet diverter valve is fitted cleanly with proper sealing, and tubing is trimmed squarely.',
        },
        {
          title: 'Initial flush & air purge',
          detail: 'New or relocated systems are flushed to remove trapped air and initial carbon dust before filling the storage tank.',
        },
        {
          title: 'Pressurized leak & cut-off check',
          detail: 'Every push-fit elbow, valve, and housing is watched dry under operating pressure, and tank auto-cut is verified.',
        },
      ]}
      componentsHeading="Fittings & site considerations to check beforehand"
      componentsIntro="Some installation sites need minor plumbing adapters or clearance adjustments depending on your kitchen layout."
      componentsList={[
        {
          name: 'Inlet diverter valve & tap threads',
          detail: 'Wall mixers, angle valves, and older iron pipes may need a compatible tee/diverter adapter.',
        },
        {
          name: 'Granite, tile, or cabinet pass-throughs',
          detail: 'Confirm landlord or society permission before drilling into ceramic tiles, granite counters, or modular cabinets.',
        },
        {
          name: 'Safe electrical socket clearance',
          detail: 'Power outlets should sit dry and away from direct sink splash or filter housing drip paths.',
        },
        {
          name: 'Service access clearance',
          detail: 'Leaving room below or beside the cabinet simplifies future cartridge swaps without demounting the purifier.',
        },
      ]}
      whenToCallHeading="When to book a professional installation technician"
      whenToCallItems={[
        'Setting up a newly purchased wall-mounted or under-sink RO/UV purifier.',
        'Moving apartments and wanting safe draining, uninstallation, and reinstallation.',
        'Remodelling your kitchen and relocating the purifier to a different wall or cabinet.',
        'Switching from an older purifier to a model with different bracket spacing or tubing routes.',
        'Adding an external sediment pre-filter housing to handle dusty or borewell water.',
        'Correcting a messy previous install with leaking valves, sagging drain pipes, or vibrating brackets.',
      ]}
      checklistHeading="Quick checklist before our technician arrives"
      checklistItems={[
        'Confirm a working cold-water inlet tap and splash-safe power socket near the planned spot',
        'Verify building or landlord permission if tile, wall, or countertop drilling is needed',
        'Share whether you need new installation, under-sink setup, uninstallation, or shifting reinstallation',
      ]}
      relatedServiceIds={['water-leakage', 'ro-servicing', 'filter-replacement']}
      faqs={[
        {
          question: 'Do you offer uninstallation-only service when shifting homes?',
          answer: 'Yes. We isolate water and power, drain residual water, disconnect and cap tubing ends, and gather diverter fittings neatly for transit.',
        },
        {
          question: 'Does installation automatically include drilling or extra plumbing adapters?',
          answer: 'Basic mounting and standard connections depend on your site layout. If extra adapters, longer food-grade tubing, or specialized drilling are needed, we confirm compatibility and cost with you before proceeding.',
        },
        {
          question: 'Should I run a relocated purifier right away after shifting?',
          answer: 'It is best to flush the unit first, inspect housings for transit loosening, and confirm all joints stay dry under operating pressure before drinking.',
        },
        {
          question: 'Are you an authorized brand installer for manufacturer warranty activation?',
          answer: 'No. Auro Water Purifier Services is an independent service provider. If a brand-new purifier requires official manufacturer installation to keep a factory warranty active, check your brand’s warranty booklet first.',
        },
      ]}
    />
  );
}
