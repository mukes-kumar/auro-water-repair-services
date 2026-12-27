/**
 * CENTRAL BUSINESS CONFIGURATION — AURO WATER PURIFIER SERVICES
 * -----------------------------------------------------------------------------
 * Replace placeholder values below with verified business details before launch.
 * Empty fields (email, address, Google Maps embed, socials, testimonials,
 * team members, verified metrics, confirmed prices) remain intentionally blank
 * so no fabricated claims, reviews, affiliations, or addresses are displayed.
 */

export interface ServiceCatalogEntry {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  ctaLabel: string;
  imageKey: 'roRepair' | 'heroTechnician' | 'roFilters' | 'roPureWater' | 'roInstallation' | 'roLeakage';
  bookingLabel: string;
  popular?: boolean;
}

export interface MaintenancePlan {
  id: string;
  name: string;
  priceLabel: string;
  cadence: string;
  summary: string;
  includes: string[];
  recommended?: boolean;
}

export interface ServiceAreaEntry {
  slug: string;
  city: string;
  state?: string;
  locality: string;
  pinCodes: string[];
  isConfigured: boolean;
  intro: string;
  waterNotes: string[];
  commonPurifierSetups?: string[];
  recommendedServiceIds?: string[];
  travelNote: string;
}

export interface TestimonialEntry {
  id: string;
  customerName: string;
  locality: string;
  serviceUsed: string;
  quote: string;
  dateLabel: string;
}

export interface TeamMemberEntry {
  id: string;
  name: string;
  role: string;
  experienceNote: string;
  certifications: string[];
}

export interface VerifiedStatEntry {
  label: string;
  value: number;
  suffix: string;
  context: string;
}

export const siteConfig = {
  brandShortName: 'Auro',
  brandTagline: 'Water Purifier Repair & Service',
  brandName: 'Auro Water Purifier Services',
  independentNotice:
    'Auro Water Purifier Services is an independent water purifier repair and maintenance service provider. We do not claim to be an official manufacturer, authorized service centre, or brand-affiliated representative.',
  // Replace with your live HTTPS domain before launch (used for canonical URLs & JSON-LD).
  productionDomain: 'https://aurowaterpurifier.example',
  isDomainConfigured: false,

  // Contact details (replace with verified business numbers)
  contact: {
    isConfigured: false,
    phoneDisplay: '+91 00000 00000',
    phoneE164: '+910000000000',
    whatsappNumber: '910000000000', // digits only, country code included
    email: '', // Add verified email, e.g. 'support@yourdomain.com'
    primaryCity: '', // Add verified primary city served, e.g. 'Pune'
    primaryState: '', // Add verified state/region, e.g. 'Maharashtra'
    addressLine: '', // Add verified street address only once confirmed (leave blank for service-area-only until verified)
    cityStatePin: '', // e.g. 'City, State 000000'
    serviceAreaMode: 'service-area-only' as 'service-area-only' | 'storefront' | 'hybrid',
    serviceHours: '', // e.g. 'Mon–Sun: 8:00 AM – 8:00 PM'
    googleMapsEmbedUrl: '', // Paste official Google Maps embed URL only after verifying address
    ownerNote:
      'Placeholder contact details are active. Update /src/config/siteConfig.ts with your verified phone, WhatsApp number, email, primary city, address, and opening hours before going live.',
  },

  // Social profiles — add verified URLs only; empty entries stay hidden in the footer
  socialLinks: {
    facebook: '',
    instagram: '',
    youtube: '',
    googleBusiness: '',
  },

  // Optional SEO & Analytics IDs
  analytics: {
    googleSearchConsoleMeta: '',
    ga4MeasurementId: '',
  },

  // Verified business statistics — leave empty until you have real, auditable figures
  verifiedStats: [] as VerifiedStatEntry[],

  // Authentic customer testimonials — add real, attributable reviews only
  testimonials: [] as TestimonialEntry[],

  // Team / technician profiles — add real technician names and credentials only
  teamMembers: [] as TeamMemberEntry[],

  // All 8 core water purifier services
  services: [
    {
      id: 'ro-repair',
      slug: '/services/ro-repair',
      title: 'RO Water Purifier Repair',
      shortTitle: 'RO Repair',
      shortDescription:
        'Diagnosis and repair for no-power faults, slow output, continuous draining, auto-cut issues, taste changes, and tank fill failures.',
      ctaLabel: 'Explore RO Repair',
      imageKey: 'roRepair',
      bookingLabel: 'RO Water Purifier Repair',
      popular: true,
    },
    {
      id: 'ro-servicing',
      slug: '/services/ro-servicing',
      title: 'RO Water Purifier Servicing',
      shortTitle: 'RO Servicing',
      shortDescription:
        'Routine purifier inspection, filter condition checks, sanitization cleaning, leak testing, pump checks, and preventive recommendations.',
      ctaLabel: 'Explore Servicing',
      imageKey: 'heroTechnician',
      bookingLabel: 'RO Water Purifier Servicing',
      popular: true,
    },
    {
      id: 'filter-replacement',
      slug: '/services/filter-replacement',
      title: 'RO Filter Replacement',
      shortTitle: 'Filter Replacement',
      shortDescription:
        'Compatible replacement for sediment, pre-carbon, post-carbon, UF filters, UV lamps, and manufacturer-specific cartridges.',
      ctaLabel: 'Explore Filter Replacement',
      imageKey: 'roFilters',
      bookingLabel: 'RO Filter Replacement',
      popular: true,
    },
    {
      id: 'ro-membrane',
      slug: '/services/ro-membrane',
      title: 'RO Membrane Repair & Replacement',
      shortTitle: 'RO Membrane',
      shortDescription:
        'Performance inspection, compatibility matching, and careful replacement when purification output drops or water taste shifts.',
      ctaLabel: 'Explore Membrane Service',
      imageKey: 'roPureWater',
      bookingLabel: 'RO Membrane Repair & Replacement',
      popular: true,
    },
    {
      id: 'ro-installation',
      slug: '/services/ro-installation',
      title: 'RO Installation & Uninstallation',
      shortTitle: 'Installation',
      shortDescription:
        'Wall-mounted and under-sink installations, shifting relocation, inlet and drain connection checks, and post-setup leak testing.',
      ctaLabel: 'Explore Installation',
      imageKey: 'roInstallation',
      bookingLabel: 'RO Installation & Uninstallation',
    },
    {
      id: 'water-leakage',
      slug: '/services/water-leakage',
      title: 'RO Water Leakage Repair',
      shortTitle: 'Leakage Repair',
      shortDescription:
        'Locating and resolving drips around push-fit connectors, tubing, filter housings, storage tanks, O-rings, and valves.',
      ctaLabel: 'Explore Leakage Repair',
      imageKey: 'roLeakage',
      bookingLabel: 'RO Water Leakage Repair',
    },
    {
      id: 'ro-pump-repair',
      slug: '/services/ro-pump-repair',
      title: 'RO Pump & Electrical Repair',
      shortTitle: 'Pump & Electrical',
      shortDescription:
        'Safe diagnosis for low-pressure booster pumps, SMPS power adapters, solenoid valves, float switches, and internal wiring.',
      ctaLabel: 'Explore Pump Repair',
      imageKey: 'roRepair',
      bookingLabel: 'RO Pump & Electrical Repair',
    },
    {
      id: 'maintenance-plans',
      slug: '/services/maintenance-plans',
      title: 'Water Purifier Maintenance Plans',
      shortTitle: 'Maintenance Plans',
      shortDescription:
        'Compare one-time servicing, periodic upkeep, filter replacement packages, and custom plans tailored to your water quality.',
      ctaLabel: 'Compare Plans',
      imageKey: 'roPureWater',
      bookingLabel: 'Maintenance Plan Enquiry',
    },
  ] as ServiceCatalogEntry[],

  // Editable & configurable maintenance plan pricing (defaults to "Request a Quote" with no invented prices)
  pricingConfigured: false,
  maintenancePlans: [
    {
      id: 'one-time-service',
      name: 'One-Time Servicing',
      priceLabel: 'Request a Quote',
      cadence: 'Single scheduled visit',
      summary: 'Ideal when your purifier needs a thorough checkup, cleaning, or fault assessment.',
      includes: [
        'General purifier and external tank inspection',
        'Sediment and carbon filter condition check',
        'Membrane output and water taste assessment',
        'Tubing, housing, and connector leak inspection',
        'Pump, adapter, and auto-cut functionality check',
      ],
    },
    {
      id: 'periodic-maintenance',
      name: 'Periodic Maintenance',
      priceLabel: 'Request a Quote',
      cadence: 'Scheduled interval based on usage',
      summary: 'Ongoing preventive upkeep planned around your household consumption and source water.',
      includes: [
        'Planned routine inspection visits',
        'Preventive cleaning and internal flush checks',
        'Early tracking of declining flow or rising reject ratio',
        'Leakage, float switch, and electrical safety checks',
        'Service notes on future part compatibility',
      ],
      recommended: true,
    },
    {
      id: 'filter-replacement-service',
      name: 'Filter Replacement Service',
      priceLabel: 'Request a Quote',
      cadence: 'Parts quoted after model check',
      summary: 'Targeted replacement for worn cartridges selected to match your exact purifier model.',
      includes: [
        'Compatibility verification for your purifier model',
        'Sediment, pre-carbon, or post-carbon cartridge swap',
        'UV lamp, UF module, or RO membrane option as required',
        'Flushing of new carbon cartridges prior to use',
        'Post-replacement leak and flow check',
      ],
    },
    {
      id: 'custom-plan',
      name: 'Custom Maintenance Plan',
      priceLabel: 'Request a Quote',
      cadence: 'Homes, offices & shared kitchens',
      summary: 'Flexible servicing schedules for multi-unit homes, apartments, clinics, or small offices.',
      includes: [
        'Tailored visit frequency for heavy daily usage',
        'Multi-purifier tracking across floors or cabins',
        'Priority scheduling enquiry window',
        'Consolidated service estimate before each visit',
      ],
    },
  ] as MaintenancePlan[],

  // Common symptom quick-links on homepage that preselect the matching service in /book-service
  commonSymptoms: [
    {
      title: 'Purifier Not Turning On',
      detail: 'No LED lights, blank panel, or silent motor when switched on.',
      serviceId: 'ro-pump-repair',
      serviceLabel: 'RO Pump & Electrical Repair',
    },
    {
      title: 'Slow or No Water Output',
      detail: 'Trickling faucet stream or long waits to fill a single bottle.',
      serviceId: 'ro-repair',
      serviceLabel: 'RO Water Purifier Repair',
    },
    {
      title: 'Water Leaking Under Unit',
      detail: 'Drips on the kitchen counter, cabinet base, or around housings.',
      serviceId: 'water-leakage',
      serviceLabel: 'RO Water Leakage Repair',
    },
    {
      title: 'Continuous Drain Water',
      detail: 'Reject pipe runs non-stop even when the storage tank is full.',
      serviceId: 'ro-repair',
      serviceLabel: 'RO Water Purifier Repair',
    },
    {
      title: 'Unusual Taste or Odour',
      detail: 'Noticeable change in drinking water taste, smell, or clarity.',
      serviceId: 'filter-replacement',
      serviceLabel: 'RO Filter Replacement',
    },
    {
      title: 'Loud Pump or Vibration',
      detail: 'Buzzing, rattling, or intermittent humming during tank fill.',
      serviceId: 'ro-pump-repair',
      serviceLabel: 'RO Pump & Electrical Repair',
    },
  ],

  // Actual service areas — replace sample templates with ONLY verified cities, localities, and pin codes.
  // While `isConfigured` is false, local pages are clearly marked as templates and set to `noindex`.
  serviceAreas: [
    {
      slug: 'primary-city-central',
      city: 'Your Primary City',
      state: 'Your State',
      locality: 'Central Locality (Template)',
      pinCodes: ['000001'],
      isConfigured: false,
      intro:
        'Replace this template entry in src/config/siteConfig.ts with your actual central service neighbourhood, verified pin codes, and realistic local service information.',
      waterNotes: [
        'Describe whether homes in this zone mainly use municipal supply, borewell water, or tanker water.',
        'Mention typical inlet pressure conditions (overhead tank, booster line, or high-rise supply).',
      ],
      commonPurifierSetups: [
        'Wall-mounted domestic RO/UV purifiers',
        'Under-sink RO systems in modular kitchens',
      ],
      recommendedServiceIds: ['ro-repair', 'ro-servicing', 'filter-replacement', 'water-leakage'],
      travelNote: 'Add your verified dispatch window and any inspection fee details here.',
    },
    {
      slug: 'primary-city-north',
      city: 'Your Primary City',
      state: 'Your State',
      locality: 'North Zone (Template)',
      pinCodes: ['000002'],
      isConfigured: false,
      intro:
        'Use this reusable local landing page to share real neighbourhood service details, water-hardness notes, and supported apartment complexes.',
      waterNotes: [
        'Note typical sediment or scaling issues reported by residents in this neighbourhood.',
        'List compatible services available such as filter replacement, relocation, and leak checks.',
      ],
      commonPurifierSetups: [
        'RO+UV purifiers for mixed borewell/municipal supply',
        'Shifting & reinstallation for rental apartments',
      ],
      recommendedServiceIds: ['ro-membrane', 'filter-replacement', 'ro-installation', 'ro-servicing'],
      travelNote: 'Update dispatch days and service availability hours in siteConfig.ts.',
    },
    {
      slug: 'primary-city-south',
      city: 'Your Primary City',
      state: 'Your State',
      locality: 'South Zone (Template)',
      pinCodes: ['000003'],
      isConfigured: false,
      intro:
        'Duplicate and customize this entry only for real localities and pin codes where your technicians actually travel.',
      waterNotes: [
        'Share practical advice relevant to local water storage tanks or high-rise inlet pressure.',
        'Avoid creating pages for unsupported suburbs or inventing local office addresses.',
      ],
      commonPurifierSetups: [
        'Multi-unit office & shared-kitchen purifiers',
        'Domestic wall-mounted RO and UV units',
      ],
      recommendedServiceIds: ['ro-pump-repair', 'water-leakage', 'maintenance-plans', 'ro-repair'],
      travelNote: 'Confirm whether same-day or scheduled next-day visits apply to this area.',
    },
  ] as ServiceAreaEntry[],

  // Configurable legal terms
  legal: {
    lastUpdated: 'December 2026',
    warrantyNote:
      'Replace this note in src/config/siteConfig.ts with your actual workmanship warranty period and spare-part terms. Do not list manufacturer warranties unless explicitly confirmed.',
    cancellationNote:
      'State your actual rescheduling notice window, cancellation terms, and whether a diagnostic inspection fee applies if the customer chooses not to proceed after inspection.',
  },

  // Frequently asked questions (honest, non-fabricated, no universal interval myths)
  faqs: [
    {
      question: 'What details should I share when booking a water purifier service?',
      answer:
        'Share your purifier type (RO, UV, UF, RO+UV, or other), brand and model if visible, the symptom you noticed, and your locality or pin code. This helps the technician check part compatibility before visiting.',
    },
    {
      question: 'How often do RO filters and membranes need replacement?',
      answer:
        'There is no single fixed interval that fits every home. Filter and membrane life depends on your source water quality (municipal vs. borewell), daily water consumption, pre-filtration setup, purifier model, and the manufacturer’s recommendations.',
    },
    {
      question: 'Why is my RO purifier draining water continuously?',
      answer:
        'Continuous drain flow can stem from several causes, including a stuck float or auto-shutoff switch, a faulty solenoid valve, low feed pressure, a worn flow restrictor, or a partially choked membrane. A technician inspects these components in sequence to identify the real fault.',
    },
    {
      question: 'Are you an official manufacturer or authorized brand service centre?',
      answer:
        'No. Auro Water Purifier Services is an independent repair and maintenance provider. We do not claim official manufacturer authorization or factory warranty coverage unless explicitly confirmed.',
    },
    {
      question: 'Do you share an estimate before replacing filters or parts?',
      answer:
        'Yes. After checking the purifier and confirming compatible parts for your model, we explain the findings and expected cost so you can approve any work before replacement begins.',
    },
    {
      question: 'How do I check if my area is covered?',
      answer:
        'Visit our Service Areas page or send your locality and pin code on WhatsApp to confirm current technician availability.',
    },
  ],
};
