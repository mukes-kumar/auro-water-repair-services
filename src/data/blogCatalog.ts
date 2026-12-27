/**
 * SINGLE SOURCE OF TRUTH FOR BLOG CONTENT & SEO METADATA
 * -----------------------------------------------------------------------------
 * Pure TypeScript module (zero React, browser, or asset-import dependencies)
 * so both the React frontend and Express server (serverSeo.ts + sitemap.xml)
 * consume the exact same canonical articles.
 *
 * To publish a new permanent, SEO-indexed article:
 *   1. Append a new entry to `BLOG_CATALOG` below (or copy the generated TS
 *      snippet from the "Add Article" preview editor on /blog).
 *   2. Rebuild/restart the server — /blog/<slug>, <head> metadata, JSON-LD,
 *      and /sitemap.xml update automatically.
 *
 * Do NOT invent author names, credentials, ratings, or customer statistics.
 * Leave `author` undefined when no verified person is assigned; Article schema
 * automatically credits the business organization honestly.
 */

export type BlogCategory =
  | 'Troubleshooting'
  | 'Filters & Parts'
  | 'Maintenance'
  | 'Installation'
  | 'Safety & Repairs';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  safetyNote?: string;
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogAuthor {
  name: string;
  role?: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  updatedAt?: string;
  readTime: string;
  author?: BlogAuthor; // Leave omitted unless a real verified author name is supplied
  imageSrc: string;
  imageAlt: string;
  relatedServicePath: string;
  relatedServiceLabel: string;
  bookingPreset: string;
  sections: BlogSection[];
  faqs: BlogFaq[];
  isCustom?: boolean;
}

const HERO_IMG = '/src/assets/images/hero_ro_technician_1798222282265.jpg';
const REPAIR_IMG = '/src/assets/images/service_ro_repair_1798222282011.jpg';
const FILTERS_IMG = '/src/assets/images/service_ro_filters_1798222281680.jpg';
const INSTALL_IMG = '/src/assets/images/service_ro_installation_1798222283985.jpg';
const WATER_IMG = '/src/assets/images/service_ro_pure_water_1798222283256.jpg';
const LEAK_IMG = '/src/assets/images/service_ro_leakage_1798222284643.jpg';

export const BLOG_CATALOG: BlogArticle[] = [
  {
    slug: 'ro-purifier-not-dispensing-water',
    title: 'Why Is My RO Water Purifier Not Dispensing Water?',
    seoTitle: 'RO Purifier Not Dispensing Water? Causes & Safe Checks',
    seoDescription:
      'Find out why your RO water purifier is not giving water — from closed valves and empty tanks to blocked filters, airlocks, or solenoid valve faults.',
    excerpt:
      'No water coming from the drinking faucet? Walk through safe external checks first and understand the internal faults technicians inspect next.',
    category: 'Troubleshooting',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    readTime: '5 min read',
    imageSrc: REPAIR_IMG,
    imageAlt: 'Technician checking internal tubing and booster pump inside a white RO water purifier',
    relatedServicePath: '/services/ro-repair',
    relatedServiceLabel: 'RO Water Purifier Repair',
    bookingPreset: 'RO Water Purifier Repair',
    sections: [
      {
        heading: 'Start with the simplest external causes',
        paragraphs: [
          'When an RO water purifier stops dispensing drinking water, the problem is not always an expensive internal breakdown. Before assuming the booster pump or membrane has failed, rule out everyday supply interruptions that can stop tank refilling.',
        ],
        bullets: [
          'The raw cold-water inlet diverter valve under the sink or on the wall may be turned off after cleaning or plumbing work.',
          'The wall power socket may be switched off, tripped, or loose — leaving indicator lights blank and the tank empty.',
          'Building or overhead tank water pressure may have dropped temporarily, tripping the low-pressure switch.',
          'The purifier dispensing tap itself may be partially clogged or stuck if water sits inside the tank without coming out.',
        ],
      },
      {
        heading: 'Internal faults that stop water flow',
        paragraphs: [
          'If power and raw water reach the unit normally yet the storage tank remains empty or refuses to dispense, technicians trace the path stage by stage rather than guessing a single faulty part.',
        ],
        bullets: [
          'Severely blocked sediment or pre-carbon cartridges choking water before it reaches the booster pump.',
          'A stuck-closed solenoid valve (SV) blocking inlet flow even when power turns on.',
          'A failed SMPS power adapter supplying enough current for a small LED but not enough to start the pump.',
          'Trapped air inside a freshly changed filter housing preventing the pump head from priming.',
          'A heavily fouled RO membrane or kinked internal push-fit tube.',
        ],
        safetyNote:
          'Do not open internal electrical wiring or unclip pressurized push-fit hoses while the power socket is switched on. If external supply and power look normal, switch off power before booking an inspection.',
      },
    ],
    faqs: [
      {
        question: 'My purifier tank feels full, but nothing comes out of the tap. Why?',
        answer:
          'That usually points to the dispensing faucet, a kinked outlet line, or an airlock rather than the RO membrane itself. A technician inspects the tap and tank outlet valve directly.',
      },
      {
        question: 'Can a purifier stop producing water right after plumbing repairs?',
        answer:
          'Yes. Pipework often releases extra rust flakes and sand into the supply line, which can rapidly load the external pre-filter or introduce trapped air into the inlet tube.',
      },
      {
        question: 'Should I leave the purifier switched on if no water is coming out?',
        answer:
          'No. Running a booster pump dry with blocked or absent inlet water creates unnecessary heat and wear. Switch the socket off until supply is restored or inspected.',
      },
    ],
  },
  {
    slug: 'ro-water-leakage-where-to-check',
    title: 'Common Reasons for Water Leakage in an RO Purifier',
    seoTitle: 'Common Reasons for RO Water Purifier Leakage | Guide',
    seoDescription:
      'Spot common RO water purifier leak points including push-fit elbows, filter housing O-rings, hairline cracks, tank taps, and drain lines — safely.',
    excerpt:
      'Understand why drips appear under a kitchen cabinet or wall unit, why leaks sometimes start only when full, and what to shut off immediately.',
    category: 'Troubleshooting',
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    readTime: '5 min read',
    imageSrc: LEAK_IMG,
    imageAlt: 'Technician inspecting under-sink RO water purifier valves, housings, and tubing connections for leaks',
    relatedServicePath: '/services/water-leakage',
    relatedServiceLabel: 'RO Water Leakage Repair',
    bookingPreset: 'RO Water Leakage Repair',
    sections: [
      {
        heading: 'Immediate safety steps when you spot a drip',
        paragraphs: [
          'Because RO purifiers sit beside electrical sockets and wooden kitchen cabinetry, even a slow weep deserves quick attention. Before wiping surfaces or looking closely, isolate electricity and water first.',
        ],
        safetyNote:
          'Switch off the wall power socket and close the raw water inlet valve right away if water drips near the SMPS adapter, cord, or rear cabinet opening.',
      },
      {
        heading: 'Where water leaks usually originate',
        paragraphs: [
          'Water tracks downward along hoses and backplates, so the puddle rarely sits directly underneath the true leak point. Technicians dry everything thoroughly first and inspect these common joints under pressure:',
        ],
        bullets: [
          'Push-fit quick-connect elbows or tees where tubing was cut unevenly, scratched, or missing a collet locking clip.',
          'Pinched, dry, or flattened rubber O-rings seated inside vertical filter housing sumps.',
          'Hairline neck cracks in plastic filter bowls caused by over-tightening with a wrench.',
          'Loose bulkhead nuts or worn washers on storage tank dispensing taps.',
          'Weeping inlet diverter valves or dislodged reject water drain tubing backing water onto the counter.',
        ],
      },
      {
        heading: 'Why some purifiers leak only after switching off',
        paragraphs: [
          'Once the storage tank fills and auto-shutoff stops active flow, static water pressure rises inside inlet tubes, check valves, and filter housings. A slightly aged O-ring or weak connector can stay completely dry while running yet weep slowly overnight.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I tighten a leaking plastic filter housing harder?',
        answer:
          'Avoid forcing plastic housings tighter. Over-tightening commonly crushes the rubber O-ring or cracks the threaded collar. Opening, cleaning the groove, and reseating properly is much safer.',
      },
      {
        question: 'Does wrapping plumbing tape around a push-fit elbow fix a leak?',
        answer:
          'Usually not. Quick-connect fittings seal internally against a smooth, squarely cut tube end. External tape hides dripping briefly without restoring a reliable seal under pressure.',
      },
    ],
  },
  {
    slug: 'when-to-replace-ro-membrane',
    title: 'When Should You Replace an RO Membrane?',
    seoTitle: 'When Should You Replace an RO Membrane? Key Signs',
    seoDescription:
      'Learn the practical signs of a worn RO membrane — and why pre-filters, pump pressure, and housing seals must be checked before replacing it.',
    excerpt:
      'Slow output does not always mean a failed membrane. Here is how to tell when inspection genuinely calls for an RO membrane replacement.',
    category: 'Filters & Parts',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-12',
    readTime: '5 min read',
    imageSrc: WATER_IMG,
    imageAlt: 'Purified drinking water pouring smoothly from a brushed steel RO kitchen faucet',
    relatedServicePath: '/services/ro-membrane',
    relatedServiceLabel: 'RO Membrane Service',
    bookingPreset: 'RO Membrane Repair & Replacement',
    sections: [
      {
        heading: 'Why there is no single calendar date for every home',
        paragraphs: [
          'You will often hear rigid claims that every RO membrane must be swapped on one fixed schedule. In reality, membrane life depends strongly on your source water hardness and silt load, chlorine exposure, daily family consumption, pre-filter upkeep, purifier design, and the manufacturer’s recommendations.',
        ],
      },
      {
        heading: 'Practical signs that prompt a membrane check',
        bullets: [
          'Purified output remains very slow even after verifying raw inlet pressure and clean sediment/carbon pre-filters.',
          'Water taste feels noticeably heavier, saltier, or altered compared with your usual supply.',
          'Reject water flows heavily while the storage tank takes hours to recover.',
          'Output quality readings show reduced rejection performance during inspection.',
        ],
        paragraphs: [
          'Notice that several of these clues overlap with a choked pre-filter, weak booster pump, or flat housing O-ring. Inspecting upstream components first avoids paying for a membrane swap when a smaller fitting or filter is at fault.',
        ],
      },
      {
        heading: 'Why upstream protection matters at replacement time',
        paragraphs: [
          'If a new RO membrane is fitted behind exhausted pre-carbon or sediment cartridges, chlorine and grit can degrade the new element rapidly. Checking pre-filters, housing O-rings, and the reject-line flow restrictor together protects your replacement.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a choked RO membrane be washed and reused safely?',
        answer:
          'Severely scaled or physically torn domestic RO membranes generally cannot be restored reliably for safe drinking water. Inspection confirms whether replacement is genuinely required.',
      },
      {
        question: 'Do all RO membranes fit inside every purifier?',
        answer:
          'No. Membranes vary by GPD capacity rating, housing length, end-cap design, and proprietary twist-lock formats on certain models. Compatibility must match your purifier and booster pump.',
      },
    ],
  },
  {
    slug: 'when-to-schedule-ro-maintenance',
    title: 'Signs That Your Water Purifier Needs Servicing',
    seoTitle: 'Signs Your Water Purifier Needs Servicing | Checklist',
    seoDescription:
      'Watch for early signs your RO water purifier needs servicing — slower tank filling, taste shifts, pump noise, damp fittings, and heavy silt loading.',
    excerpt:
      'Spotting early wear before a sudden breakdown helps protect pumps, seals, and membranes without unnecessary emergency visits.',
    category: 'Maintenance',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    readTime: '4 min read',
    imageSrc: HERO_IMG,
    imageAlt: 'Technician inspecting a wall-mounted RO water purifier above a modern kitchen sink',
    relatedServicePath: '/services/ro-servicing',
    relatedServiceLabel: 'RO Water Purifier Servicing',
    bookingPreset: 'RO Water Purifier Servicing',
    sections: [
      {
        heading: 'Early cues your purifier gives before stopping',
        paragraphs: [
          'Most households wait until drinking water stops completely before calling for service. Paying attention to subtle day-to-day changes keeps the purifier running steadily and prevents dirt buildup from straining downstream parts.',
        ],
        bullets: [
          'Longer tank refill times or a noticeably thinner faucet stream.',
          'Flat, stale, earthy, or slightly chlorinated drinking water taste.',
          'Pump humming louder than usual, vibrating the wall bracket, or cycling on and off.',
          'Brown silt coating the inside of a clear external pre-filter bowl.',
          'Minor white mineral crust or dampness forming around elbow joints or taps.',
          'Restarting the unit after a long vacation, apartment vacancy, or overhead tank cleaning.',
        ],
      },
      {
        heading: 'What an honest routine service visit should cover',
        paragraphs: [
          'A thorough preventive visit inspects inlet supply, external pre-filters, accessible tank hygiene, fittings under operating pressure, pump and adapter health, and auto-cut shutoff behaviour. Any optional filter replacement should be explained and approved only after inspection.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should filters be replaced automatically during every servicing visit?',
        answer:
          'No. Inspection checks which stages actually show wear based on your source water and usage. Parts should only be replaced when genuinely needed and approved by you.',
      },
      {
        question: 'Why does service matter after building plumbing or tank cleaning?',
        answer:
          'Overhead tank cleaning and pipe maintenance stir up loose sediment and rust flakes that quickly load pre-filters and restrict flow inside the purifier.',
      },
    ],
  },
  {
    slug: 'ro-purifier-making-unusual-noise',
    title: 'Why Is the RO Purifier Making Unusual Noise?',
    seoTitle: 'RO Purifier Making Unusual Noise? Causes & Safety Tips',
    seoDescription:
      'Troubleshoot humming, rattling, buzzing, or knocking noises in an RO water purifier — from trapped air and loose brackets to booster pump wear.',
    excerpt:
      'A gentle hum while filling is normal. Loud rattling, rapid clicking, or grinding points to vibration, trapped air, or pump strain worth checking.',
    category: 'Troubleshooting',
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    readTime: '5 min read',
    imageSrc: REPAIR_IMG,
    imageAlt: 'Technician checking booster pump mountings and tubing inside an open RO purifier',
    relatedServicePath: '/services/ro-pump-repair',
    relatedServiceLabel: 'RO Pump & Electrical Repair',
    bookingPreset: 'RO Pump & Electrical Repair',
    sections: [
      {
        heading: 'Normal operating hum vs. fault noises',
        paragraphs: [
          'Reverse osmosis units use an electric booster pump to push water through the fine membrane, so a quiet, steady hum while the tank refills is completely normal. Unusual noises usually fall into a few distinct patterns:',
        ],
        bullets: [
          'Rattling or buzzing against the wall: loose mounting screws, worn rubber vibration grommets, or tubing resting against the cabinet panel.',
          'Irregular gurgling or chugging: air trapped inside the pump head or filter housing, often right after a water outage or cartridge change.',
          'Clicking on and off rapidly: weak raw inlet pressure repeatedly tripping the low-pressure switch, or a failing SMPS power adapter sagging under load.',
          'Loud grinding or harsh knocking: internal booster pump head wear or dry-running caused by severely starved inlet flow.',
        ],
      },
      {
        heading: 'Safe checks before requesting a pump inspection',
        paragraphs: [
          'Confirm that the raw water supply valve is fully open and gently check whether the cabinet sits firmly on its wall hooks without pressing against tiles or kitchen shelves. Do not unscrew internal pump heads or electrical mounts yourself.',
        ],
        safetyNote:
          'If loud noise is accompanied by a burning smell, unusual heat around the adapter box, crackling sounds, or tripping breakers, switch off the wall socket immediately.',
      },
    ],
    faqs: [
      {
        question: 'Can a noisy booster pump always be repaired?',
        answer:
          'Sometimes noise clears up simply by securing loose mounts or purging trapped air. When internal diaphragm bearings wear heavily, replacing the pump or pump head is generally more reliable than temporary fixes.',
      },
      {
        question: 'Why does noise suddenly get louder right after a filter change?',
        answer:
          'Air pockets trapped inside fresh housings frequently cause temporary humming or gurgling until properly flushed out.',
      },
    ],
  },
  {
    slug: 'ro-purifier-slow-water-flow-causes',
    title: 'RO Water Flow Is Slow: Possible Causes and Solutions',
    seoTitle: 'RO Water Flow Is Slow? Possible Causes & Solutions',
    seoDescription:
      'Learn why an RO water purifier gives slow output — from clogged pre-filters and low feed pressure to booster pump wear and membrane fouling.',
    excerpt:
      'From clogged pre-filters to weak booster pump pressure and choked RO membranes — here is how technicians narrow down slow flow.',
    category: 'Troubleshooting',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-28',
    readTime: '5 min read',
    imageSrc: REPAIR_IMG,
    imageAlt: 'Technician checking push-fit connectors and booster pump output inside an RO purifier',
    relatedServicePath: '/services/ro-repair',
    relatedServiceLabel: 'RO Water Purifier Repair',
    bookingPreset: 'RO Water Purifier Repair',
    sections: [
      {
        heading: 'Why slow flow rarely has one single answer',
        paragraphs: [
          'Noticeably slower tank filling or a thin trickle from the drinking faucet can originate at almost any stage inside a reverse osmosis system. Replacing the membrane blindly often misses an upstream blockage or weak pump.',
          'Before assuming the membrane has failed, technicians typically inspect incoming supply conditions and upstream filters in sequence.',
        ],
        bullets: [
          'Partially blocked sediment or pre-carbon cartridges reducing pressure before water reaches the membrane.',
          'Low household inlet water pressure or a half-closed diverter valve under the sink.',
          'A scaled or fouled RO membrane struggling to pass purified water.',
          'Weak booster pump output or an ageing SMPS adapter delivering insufficient voltage under load.',
          'A kinked feed tube or partially clogged flow restrictor on the reject line.',
        ],
      },
      {
        heading: 'Safe checks you can do before booking',
        paragraphs: [
          'Confirm that the wall-side inlet valve is fully open, verify the power socket is switched on, and check whether the visible external pre-filter bowl (if fitted) shows heavy brown silt. Avoid disconnecting pressurized fittings while the pump is running.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a slow drip from the RO faucet always the membrane?',
        answer:
          'No. Blocked external sediment filters, low raw water pressure, and weakened booster pumps cause very similar symptoms and are checked first during diagnosis.',
      },
      {
        question: 'Does cold weather affect RO water flow slightly?',
        answer:
          'Cold feed water is slightly denser and can modestly slow permeation through an RO membrane compared with warmer water, though a severe drop still warrants inspection.',
      },
    ],
  },
  {
    slug: 'understanding-ro-uv-uf-filter-stages',
    title: 'Understanding Sediment, Carbon and RO Membrane Filters',
    seoTitle: 'Sediment, Carbon & RO Membrane Filters Explained',
    seoDescription:
      'A clear walkthrough of sediment, pre-carbon, post-carbon, RO membrane, UV, and UF filter stages and how each protects your drinking water.',
    excerpt:
      'A jargon-free look at what sediment, carbon, RO, UV, and UF stages actually do inside your purifier — and why they work as a team.',
    category: 'Filters & Parts',
    publishedAt: '2026-11-22',
    updatedAt: '2026-11-22',
    readTime: '5 min read',
    imageSrc: FILTERS_IMG,
    imageAlt: 'New sediment filter cartridge, carbon block filter, and spiral RO membrane laid out on a clean counter',
    relatedServicePath: '/services/filter-replacement',
    relatedServiceLabel: 'RO Filter Replacement',
    bookingPreset: 'RO Filter Replacement',
    sections: [
      {
        heading: 'How layered filtration protects one another',
        paragraphs: [
          'Domestic water purifiers combine distinct filtration media in sequence so coarse grit and chlorine are captured well before water encounters the delicate semi-permeable RO membrane.',
        ],
        bullets: [
          'Sediment filter: captures visible sand, rust flakes, silt, and suspended grit.',
          'Pre-carbon filter: reduces chlorine, chemical odours, and organic taste compounds that can harm an RO membrane.',
          'RO membrane: reduces dissolved solids under booster pump pressure, sending purified water to the storage tank and concentrate to the drain.',
          'Post-carbon filter: polishes final drinking water taste and odour right before dispensing.',
          'UV lamp or UF membrane (where fitted): adds microbiological filtration suited to compatible water sources.',
        ],
      },
      {
        heading: 'Why filter life varies across households',
        paragraphs: [
          'No single calendar interval fits every model or neighbourhood. Replacement timing depends on raw water quality, suspended silt levels, daily family consumption, purifier design, and the manufacturer’s recommendations.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why must new carbon filters be flushed before drinking?',
        answer:
          'Fresh activated carbon naturally releases harmless fine carbon dust initially. Technicians flush it to the drain before reconnecting the storage tank line.',
      },
      {
        question: 'Can a sediment filter replace an RO membrane?',
        answer:
          'No. Sediment cartridges trap suspended particles like sand and silt, while an RO membrane is needed to reduce dissolved salts and minerals.',
      },
    ],
  },
  {
    slug: 'ro-water-purifier-maintenance-checklist',
    title: 'RO Water Purifier Maintenance Checklist',
    seoTitle: 'RO Water Purifier Maintenance Checklist for Homes',
    seoDescription:
      'A practical homeowner maintenance checklist covering safe visual checks, leak spotting, pre-filter awareness, and when to book professional servicing.',
    excerpt:
      'Keep your water purifier dependable with simple, tool-free checks you can do at home — and know what belongs in a technician’s inspection.',
    category: 'Maintenance',
    publishedAt: '2026-11-16',
    updatedAt: '2026-11-16',
    readTime: '5 min read',
    imageSrc: HERO_IMG,
    imageAlt: 'Technician performing preventive maintenance on a wall-mounted RO water purifier',
    relatedServicePath: '/services/maintenance-plans',
    relatedServiceLabel: 'Maintenance Plans',
    bookingPreset: 'Maintenance Plan Enquiry',
    sections: [
      {
        heading: 'Safe visual checks homeowners can do anytime',
        paragraphs: [
          'You do not need tools or technical training to notice early changes around your kitchen purifier. Quick visual awareness catches small issues before they turn into leaks or sudden shutdowns.',
        ],
        bullets: [
          'Wipe the exterior cabinet and dispensing spout gently with a clean, damp cloth (never spray cleaners inside vents or plug points).',
          'Glance inside a clear external pre-filter bowl (if installed) to spot heavy brown silt buildup.',
          'Check underneath wall brackets and inside under-sink cabinets for damp wood, puddles, or mineral crust.',
          'Verify the reject water drain pipe sits cleanly without kinks, sagging loops, or splashes.',
          'Notice whether the purifier stops draining shortly after the tank fills up.',
        ],
      },
      {
        heading: 'Checks best left to a scheduled servicing visit',
        bullets: [
          'Inspecting and flushing internal sediment, carbon, or model-specific cartridges.',
          'Testing SMPS adapter voltage under load, solenoid valve shutoff, and float switch cut-out.',
          'Checking membrane housing O-rings and purified-to-reject output balance.',
          'Reseating pressurized push-fit connectors and verifying joints dry under operating pressure.',
        ],
        paragraphs: [
          'Keep a simple note of the purifier’s brand/model and the date of your last service or filter replacement so technicians can verify compatible parts quickly next time.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I disconnect and turn off my purifier while away on a long trip?',
        answer:
          'Turning off the power socket and closing the raw water inlet valve during extended absence helps prevent unattended leaks. When returning, flush the stored tank and check flow before regular use.',
      },
      {
        question: 'Is a recurring maintenance plan necessary for every home?',
        answer:
          'Not always. Low-consumption homes on clean municipal supply often manage well with occasional one-time servicing, while borewell/high-usage homes and small offices benefit more from scheduled inspections.',
      },
    ],
  },
  {
    slug: 'when-to-call-ro-technician-vs-diy',
    title: 'When Should You Call a Technician Instead of Repairing an RO Yourself?',
    seoTitle: 'DIY vs Calling an RO Technician: Safety Guide',
    seoDescription:
      'Know which simple RO water purifier checks are safe to do yourself and when electrical, pressure, or hygiene risks mean calling a trained technician.',
    excerpt:
      'Checking valves and sockets is safe at home. Opening live electrical adapters, pressurized sumps, or sealed membranes calls for trained help.',
    category: 'Safety & Repairs',
    publishedAt: '2026-11-10',
    updatedAt: '2026-11-10',
    readTime: '4 min read',
    imageSrc: LEAK_IMG,
    imageAlt: 'Technician safely inspecting valves and pressurized fittings beneath a kitchen sink',
    relatedServicePath: '/services/ro-repair',
    relatedServiceLabel: 'RO Water Purifier Repair',
    bookingPreset: 'RO Water Purifier Repair',
    sections: [
      {
        heading: 'Simple checks that are completely safe at home',
        bullets: [
          'Confirming the wall power switch is on and the plug sits snugly in a dry socket.',
          'Checking whether the cold-water inlet valve is open.',
          'Clearing obvious kinks outside the cabinet on the reject drain pipe.',
          'Wiping away exterior dust and checking the spout for visible debris.',
          'Turning off power and water immediately if you spot a leak.',
        ],
        paragraphs: [
          'These quick checks take two minutes, require zero disassembly, and often help describe the symptom accurately when scheduling service.',
        ],
      },
      {
        heading: 'Repairs you should hand over to a technician',
        paragraphs: [
          'Once a fault goes past external valves, sockets, or visible tubing, calling a trained technician protects both your safety and the purifier’s plastic housings and electrical boards.',
        ],
        bullets: [
          'Anything involving internal SMPS power adapters, UV ballasts, PCB wiring, or tripped breakers.',
          'Testing or replacing booster pumps, solenoid valves, or pressure switches.',
          'Opening stuck or over-tightened plastic filter housings that risk cracking.',
          'Diagnosing internal membrane bypass, flow restrictor sizing, or recurring static-pressure leaks.',
          'Drilling tiles, granite counters, or cabinetry during installation or shifting.',
        ],
        safetyNote:
          'Never touch internal electrical terminals with wet hands or open a plugged-in purifier cabinet. Water and live electricity inside a compact housing create serious shock risks.',
      },
    ],
    faqs: [
      {
        question: 'Can attempting a DIY leak repair make the problem worse?',
        answer:
          'Yes. Over-tightening plastic bowls frequently cracks the neck or pinches O-rings, and uneven tube cuts cause push-fit connectors to pop loose under night-time line pressure.',
      },
      {
        question: 'What information helps a technician prepare before visiting?',
        answer:
          'Sharing your purifier type (RO/UV/UF), brand/model label, a clear description of the symptom, and your general locality helps check part compatibility ahead of time.',
      },
    ],
  },
  {
    slug: 'how-to-choose-compatible-ro-filters',
    title: 'How to Choose Compatible Replacement Filters for Your Purifier',
    seoTitle: 'How to Choose Compatible RO Replacement Filters',
    seoDescription:
      'Avoid leaks and poor filtration by verifying model fitment, port sizing, flow direction, GPD rating, and carbon flushing before buying RO filters.',
    excerpt:
      'Not every filter cylinder fits every RO cabinet. Learn what compatibility details to check so replacements seal cleanly and perform reliably.',
    category: 'Filters & Parts',
    publishedAt: '2026-11-04',
    updatedAt: '2026-11-04',
    readTime: '5 min read',
    imageSrc: FILTERS_IMG,
    imageAlt: 'Compatible replacement sediment, carbon block, and spiral-wound RO membrane cartridges',
    relatedServicePath: '/services/filter-replacement',
    relatedServiceLabel: 'RO Filter Replacement',
    bookingPreset: 'RO Filter Replacement',
    sections: [
      {
        heading: 'Compatibility checkpoints before ordering or replacing',
        paragraphs: [
          'Choosing replacement cartridges solely by lowest price or outside length often leads to leaking elbows, bypassed seals, or strain on the booster pump. Verify these core details against your actual purifier model:',
        ],
        bullets: [
          'Purifier brand, exact model name, and whether it uses standard inline filters or proprietary twist-lock cartridges.',
          'Fitting type and tube diameter (commonly 1/4-inch push-fit connectors vs. threaded ports or brand-specific locks).',
          'Printed flow-direction arrow on inline sediment and carbon housings.',
          'Membrane GPD rating and matching reject-line flow restrictor rating suited to your booster pump.',
          'Whether your model includes a UV lamp or UF hollow-fibre stage requiring exact length/pin matching.',
        ],
      },
      {
        heading: 'Independent service & parts transparency',
        paragraphs: [
          'Always ask whether quoted parts are model-matched compatible replacements or brand-specific units, and note that independent service providers do not automatically represent official manufacturer warranty programmes. Checking your warranty booklet matters if your purifier is still within factory coverage.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I use a higher-GPD RO membrane on my existing pump?',
        answer:
          'Not blindly. A membrane rated much higher than your booster pump can handle may produce inconsistent flow or cause premature wear. Specs should stay matched to your pump and housing.',
      },
      {
        question: 'What happens if an inline filter is installed backwards?',
        answer:
          'Reversing flow direction can disturb internal carbon media or check-valve behaviour and shorten filter life. Always align the arrow printed on the cartridge with water travel.',
      },
    ],
  },
  {
    slug: 'ro-continuous-draining-causes',
    title: 'Why Is My RO Purifier Draining Water Continuously?',
    seoTitle: 'Why Is My RO Purifier Draining Water Continuously?',
    seoDescription:
      'Understand normal reject flow versus continuous RO draining caused by float switches, solenoid valves, flow restrictors, or choked membranes.',
    excerpt:
      'Possible reasons the reject pipe never stops running — and why auto-cut switches and valves matter.',
    category: 'Troubleshooting',
    publishedAt: '2026-10-22',
    updatedAt: '2026-10-22',
    readTime: '4 min read',
    imageSrc: WATER_IMG,
    imageAlt: 'Purified drinking water flowing cleanly from a kitchen RO faucet',
    relatedServicePath: '/services/ro-pump-repair',
    relatedServiceLabel: 'RO Pump & Electrical Repair',
    bookingPreset: 'RO Pump & Electrical Repair',
    sections: [
      {
        heading: 'Normal reject flow vs. continuous draining',
        paragraphs: [
          'An RO purifier naturally discharges reject water while actively filling the storage tank. Once the tank reaches full level, the auto-shutoff mechanism should cut pump power and close the inlet valve so draining stops completely.',
        ],
      },
      {
        heading: 'Components inspected during diagnosis',
        bullets: [
          'Float switch or high-pressure switch stuck in the open position inside the storage tank.',
          'Solenoid valve failing to close cleanly when power cuts off.',
          'Damaged or clogged flow restrictor altering internal membrane pressure balance.',
          'Heavily choked RO membrane preventing the tank from ever reaching full cut-off level.',
          'Misrouted tubing after an earlier repair or kitchen shifting.',
        ],
        paragraphs: [
          'Leaving a continuously draining purifier switched on wastes significant water and puts unnecessary runtime hours on the booster pump.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does reject water stop as soon as power switches off?',
        answer:
          'If reject water keeps flowing even with the wall socket turned off, the solenoid valve or mechanical auto-shutoff check valve is likely failing to close completely.',
      },
    ],
  },
  {
    slug: 'wall-mounted-vs-under-sink-ro-installation',
    title: 'Wall-Mounted vs. Under-Sink RO Installation: Planning Your Kitchen Setup',
    seoTitle: 'Wall-Mounted vs Under-Sink RO Installation Checklist',
    seoDescription:
      'Compare wall-mounted and under-sink water purifier setups across supply points, power safety, drain routing, filter clearance, and leak testing.',
    excerpt:
      'Key checks covering water supply points, power sockets, drain routing, and cabinet space before installing your purifier.',
    category: 'Installation',
    publishedAt: '2026-10-08',
    updatedAt: '2026-10-08',
    readTime: '5 min read',
    imageSrc: INSTALL_IMG,
    imageAlt: 'Wall-mounted white RO water purifier installed cleanly beside pale blue kitchen cabinets',
    relatedServicePath: '/services/ro-installation',
    relatedServiceLabel: 'RO Installation Service',
    bookingPreset: 'RO Installation & Uninstallation',
    sections: [
      {
        heading: 'Practical differences to consider before mounting',
        paragraphs: [
          'Wall-mounted units keep indicator lights visible and allow direct tap access above the counter. Under-sink installations tuck housings neatly inside cabinetry with a slim dedicated countertop faucet, saving wall space.',
        ],
        bullets: [
          'Check for a nearby cold-water supply point and a safe, splash-protected power socket.',
          'Plan a tidy path for the reject water drain pipe so it does not sag, kink, or splash.',
          'Leave clearance underneath or in front of housings so technicians can swap cartridges cleanly later.',
          'Verify whether granite drilling or cabinet pass-through holes are permitted in rented kitchens.',
        ],
      },
      {
        heading: 'Why post-installation leak testing is non-negotiable',
        paragraphs: [
          'Every fresh installation or relocation ends with flushing air out of new cartridges, confirming steady flow at the drinking faucet, and watching all push-fit joints and valves dry under operating pressure.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a wall-mounted purifier always be moved under the sink?',
        answer:
          'Only if the specific model supports closed pressurized output and a countertop faucet kit. Many gravity-tank wall units cannot simply be placed inside a low cabinet.',
      },
    ],
  },
];
