/**
 * Server-side SEO manifest (zero browser or image imports so tsx/esbuild bundles cleanly).
 * Drives per-route <head> injection for crawlers, social share previews, 301 redirects,
 * canonical URLs, noindex rules, and dynamic sitemap.xml.
 */

import {BLOG_CATALOG} from './src/data/blogCatalog.js';

export interface RouteSeoEntry {
  path: string;
  title: string;
  description: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  indexable: boolean;
  priority: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  breadcrumbName: string;
  parentPath?: string;
  parentName?: string;
  serviceType?: string;
  articlePublished?: string;
  articleModified?: string;
  articleAuthor?: string;
}

export const BRAND_NAME = 'Auro Water Purifier Services';
export const BRAND_TAGLINE = 'Water Purifier Repair & Service';

const HERO_IMG = '/src/assets/images/hero_ro_technician_1798222282265.jpg';
const REPAIR_IMG = '/src/assets/images/service_ro_repair_1798222282011.jpg';
const FILTERS_IMG = '/src/assets/images/service_ro_filters_1798222281680.jpg';
const INSTALL_IMG = '/src/assets/images/service_ro_installation_1798222283985.jpg';
const WATER_IMG = '/src/assets/images/service_ro_pure_water_1798222283256.jpg';
const LEAK_IMG = '/src/assets/images/service_ro_leakage_1798222284643.jpg';

export const HERO_PRELOAD_IMAGE = HERO_IMG;

export const LEGACY_REDIRECTS: Record<string, string> = {
  '/services/ac-repair': '/services/ro-repair',
  '/services/ac-installation': '/services/ro-installation',
  '/services/ac-servicing': '/services/ro-servicing',
  '/services/appliance-repair': '/services',
  '/service-area': '/service-areas',
  '/book': '/book-service',
  '/booking': '/book-service',
  '/home': '/',
  '/privacy': '/privacy-policy',
  '/terms': '/terms-and-conditions',
};

export const ROUTE_SEO_MANIFEST: RouteSeoEntry[] = [
  {
    path: '/',
    title: 'Auro Water Purifier Repair & Service | RO Repair & Maintenance',
    description:
      'Book water purifier repair, RO servicing, filter replacement, membrane checks and installation. Contact our team for service availability and estimates.',
    ogType: 'website',
    ogImage: HERO_IMG,
    ogImageAlt: 'Technician servicing a wall-mounted RO water purifier in a modern kitchen',
    indexable: true,
    priority: '1.0',
    changefreq: 'weekly',
    breadcrumbName: 'Home',
  },
  {
    path: '/services',
    title: 'Water Purifier Services | RO Repair, Filters & Installation',
    description:
      'Explore all eight water purifier services from Auro: RO repair, servicing, filter replacement, membrane checks, installation, leakage and pump repair.',
    ogType: 'website',
    ogImage: HERO_IMG,
    ogImageAlt: 'RO water purifier repair and maintenance services overview',
    indexable: true,
    priority: '0.9',
    changefreq: 'weekly',
    breadcrumbName: 'Services',
    parentPath: '/',
    parentName: 'Home',
  },
  {
    path: '/services/ro-repair',
    title: 'RO Water Purifier Repair | Troubleshooting & Service',
    description:
      'Book RO water purifier repair for slow flow, no-power faults, continuous draining, leakage, unusual pump noise, auto-cut issues, and taste changes.',
    ogType: 'website',
    ogImage: REPAIR_IMG,
    ogImageAlt: 'Technician inspecting internal tubing and pump of an RO water purifier',
    indexable: true,
    priority: '0.9',
    changefreq: 'weekly',
    breadcrumbName: 'RO Water Purifier Repair',
    parentPath: '/services',
    parentName: 'Services',
    serviceType: 'RO water purifier repair',
  },
  {
    path: '/services/ro-servicing',
    title: 'RO Water Purifier Servicing & Preventive Care | Auro',
    description:
      'Schedule routine RO servicing for general inspection, internal cleaning, filter and membrane checks, leak testing, pump inspection, and upkeep advice.',
    ogType: 'website',
    ogImage: HERO_IMG,
    ogImageAlt: 'Technician performing routine preventive servicing on an RO water purifier',
    indexable: true,
    priority: '0.9',
    changefreq: 'weekly',
    breadcrumbName: 'RO Water Purifier Servicing',
    parentPath: '/services',
    parentName: 'Services',
    serviceType: 'RO water purifier servicing',
  },
  {
    path: '/services/filter-replacement',
    title: 'RO Filter Replacement | Sediment, Carbon, UV & UF',
    description:
      'Compatible RO filter replacement for sediment, pre-carbon, post-carbon, RO membranes, UV lamps, and UF cartridges matched to your exact purifier model.',
    ogType: 'website',
    ogImage: FILTERS_IMG,
    ogImageAlt: 'Replacement sediment, carbon block, and spiral RO membrane cartridges',
    indexable: true,
    priority: '0.9',
    changefreq: 'weekly',
    breadcrumbName: 'RO Filter Replacement',
    parentPath: '/services',
    parentName: 'Services',
    serviceType: 'RO filter cartridge replacement',
  },
  {
    path: '/services/ro-membrane',
    title: 'RO Membrane Repair & Replacement | Performance Checks',
    description:
      'Diagnose slow RO water output, altered taste, and reduced purification performance with pre-filter verification and compatible RO membrane replacement.',
    ogType: 'website',
    ogImage: WATER_IMG,
    ogImageAlt: 'Clean purified drinking water pouring from a kitchen RO faucet',
    indexable: true,
    priority: '0.9',
    changefreq: 'weekly',
    breadcrumbName: 'RO Membrane Service',
    parentPath: '/services',
    parentName: 'Services',
    serviceType: 'RO membrane inspection and replacement',
  },
  {
    path: '/services/ro-installation',
    title: 'RO Installation & Uninstallation | Wall & Under-Sink',
    description:
      'Book neat wall-mounted or under-sink RO water purifier installation, uninstallation, relocation, shifting reinstallation, and post-setup leak testing.',
    ogType: 'website',
    ogImage: INSTALL_IMG,
    ogImageAlt: 'Freshly installed matte-white wall-mounted RO water purifier in a kitchen',
    indexable: true,
    priority: '0.9',
    changefreq: 'weekly',
    breadcrumbName: 'RO Installation & Uninstallation',
    parentPath: '/services',
    parentName: 'Services',
    serviceType: 'Water purifier installation and uninstallation',
  },
  {
    path: '/services/water-leakage',
    title: 'RO Water Leakage Repair | Valve, Tube & Housing Leaks',
    description:
      'Fix dripping or leaking RO water purifiers safely. Accurate tracing for loose push-fit connectors, tubing, O-rings, filter housings, tanks, and valves.',
    ogType: 'website',
    ogImage: LEAK_IMG,
    ogImageAlt: 'Technician checking under-sink RO water purifier fittings for leakage',
    indexable: true,
    priority: '0.9',
    changefreq: 'weekly',
    breadcrumbName: 'RO Water Leakage Repair',
    parentPath: '/services',
    parentName: 'Services',
    serviceType: 'RO water leakage repair',
  },
  {
    path: '/services/ro-pump-repair',
    title: 'RO Pump & Electrical Repair | Booster Pump & SMPS',
    description:
      'Safe diagnosis for RO booster pumps, SMPS power adapters, solenoid valves, float switches, and internal wiring by water purifier technicians.',
    ogType: 'website',
    ogImage: REPAIR_IMG,
    ogImageAlt: 'Technician inspecting booster pump and electrical connectors inside an RO unit',
    indexable: true,
    priority: '0.9',
    changefreq: 'weekly',
    breadcrumbName: 'RO Pump & Electrical Repair',
    parentPath: '/services',
    parentName: 'Services',
    serviceType: 'RO booster pump and electrical repair',
  },
  {
    path: '/services/maintenance-plans',
    title: 'Water Purifier Maintenance Plans | Request a Quote',
    description:
      'Compare one-time RO servicing, periodic maintenance, filter replacement services, and custom purifier maintenance plans tailored to your water usage.',
    ogType: 'website',
    ogImage: WATER_IMG,
    ogImageAlt: 'Pure filtered drinking water from a maintained kitchen RO purifier',
    indexable: true,
    priority: '0.8',
    changefreq: 'monthly',
    breadcrumbName: 'Maintenance Plans',
    parentPath: '/services',
    parentName: 'Services',
    serviceType: 'Water purifier maintenance plans',
  },
  {
    path: '/about',
    title: 'About Auro Water Purifier Services | Independent Care',
    description:
      'Learn how Auro Water Purifier Services approaches diagnostic-first RO repairs, compatible parts, transparent estimates and honest customer care.',
    ogType: 'website',
    ogImage: HERO_IMG,
    ogImageAlt: 'Technician servicing a residential water purifier',
    indexable: true,
    priority: '0.7',
    changefreq: 'monthly',
    breadcrumbName: 'About Us',
    parentPath: '/',
    parentName: 'Home',
  },
  {
    path: '/service-areas',
    title: 'Service Areas | Water Purifier Repair Locations & PINs',
    description:
      'View active service areas and pin codes configured for Auro Water Purifier Services before booking RO repair, servicing or installation.',
    ogType: 'website',
    ogImage: INSTALL_IMG,
    ogImageAlt: 'Installed home RO water purifier in a modern kitchen',
    indexable: true,
    priority: '0.8',
    changefreq: 'weekly',
    breadcrumbName: 'Service Areas',
    parentPath: '/',
    parentName: 'Home',
  },
  {
    path: '/book-service',
    title: 'Book a Water Purifier Service | RO Repair Enquiry',
    description:
      'Request RO water purifier repair, servicing, filter change, leakage check or installation online. Pre-filled WhatsApp fallback available anytime.',
    ogType: 'website',
    ogImage: HERO_IMG,
    ogImageAlt: 'Book an RO water purifier repair or maintenance visit',
    indexable: true,
    priority: '0.8',
    changefreq: 'monthly',
    breadcrumbName: 'Book a Service',
    parentPath: '/',
    parentName: 'Home',
  },
  {
    path: '/contact',
    title: 'Contact Auro Water Purifier Services | Call & WhatsApp',
    description:
      'Contact Auro Water Purifier Services by phone, WhatsApp or enquiry form for RO repair, servicing, filter quotes and locality availability.',
    ogType: 'website',
    ogImage: HERO_IMG,
    ogImageAlt: 'Contact Auro Water Purifier Services',
    indexable: true,
    priority: '0.7',
    changefreq: 'monthly',
    breadcrumbName: 'Contact Us',
    parentPath: '/',
    parentName: 'Home',
  },
  {
    path: '/blog',
    title: 'Water Purifier Guides & RO Troubleshooting Blog | Auro',
    description:
      'Original water purifier guides covering slow RO water flow, filter stages, leakage checks, continuous draining and kitchen installation planning.',
    ogType: 'website',
    ogImage: FILTERS_IMG,
    ogImageAlt: 'RO filter cartridges and water purification guide',
    indexable: true,
    priority: '0.8',
    changefreq: 'weekly',
    breadcrumbName: 'Blog',
    parentPath: '/',
    parentName: 'Home',
  },
  ...BLOG_CATALOG.map((post): RouteSeoEntry => ({
    path: `/blog/${post.slug}`,
    title: post.seoTitle,
    description: post.seoDescription,
    ogType: 'article',
    ogImage: post.imageSrc,
    ogImageAlt: post.imageAlt,
    indexable: true,
    priority: '0.7',
    changefreq: 'monthly',
    breadcrumbName: post.title,
    parentPath: '/blog',
    parentName: 'Blog',
    articlePublished: post.publishedAt,
    articleModified: post.updatedAt || post.publishedAt,
    articleAuthor: post.author?.name,
  })),
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Auro Water Purifier Services',
    description:
      'How Auro Water Purifier Services handles booking enquiries, contact details, local theme preferences, optional photo notes and WhatsApp links.',
    ogType: 'website',
    ogImage: HERO_IMG,
    ogImageAlt: 'Auro Water Purifier Services privacy policy',
    indexable: true,
    priority: '0.3',
    changefreq: 'yearly',
    breadcrumbName: 'Privacy Policy',
    parentPath: '/',
    parentName: 'Home',
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms & Conditions | Auro Water Purifier Services',
    description:
      'Service terms, estimate approval policy, independent service provider disclosure, rescheduling notes and configurable warranty terms.',
    ogType: 'website',
    ogImage: HERO_IMG,
    ogImageAlt: 'Auro Water Purifier Services terms and conditions',
    indexable: true,
    priority: '0.3',
    changefreq: 'yearly',
    breadcrumbName: 'Terms & Conditions',
    parentPath: '/',
    parentName: 'Home',
  },
];

// Template area slugs kept explicitly noindex until real locations are configured
export const UNCONFIGURED_TEMPLATE_AREAS = new Set([
  '/service-areas/primary-city-central',
  '/service-areas/primary-city-north',
  '/service-areas/primary-city-south',
]);

export const ROUTE_SEO_MAP = new Map(ROUTE_SEO_MANIFEST.map((entry) => [entry.path, entry]));

export function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function resolveServerRouteSeo(pathname: string, hasDuplicateQuery: boolean) {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const entry = ROUTE_SEO_MAP.get(cleanPath);

  if (entry) {
    return {
      statusCode: 200,
      canonicalPath: cleanPath,
      title: entry.title,
      description: entry.description,
      ogType: entry.ogType,
      ogImage: entry.ogImage,
      ogImageAlt: entry.ogImageAlt,
      robots: hasDuplicateQuery ? 'noindex, follow' : entry.indexable ? 'index, follow' : 'noindex, nofollow',
      entry,
      isKnown: true,
    };
  }

  if (UNCONFIGURED_TEMPLATE_AREAS.has(cleanPath)) {
    return {
      statusCode: 200,
      canonicalPath: cleanPath,
      title: 'Service Area Template | Auro Water Purifier Services',
      description:
        'Reusable local service area template awaiting verified city, locality and pin code details in siteConfig.ts.',
      ogType: 'website' as const,
      ogImage: INSTALL_IMG,
      ogImageAlt: 'Auro Water Purifier Services local coverage template',
      robots: 'noindex, follow',
      entry: undefined,
      isKnown: true,
    };
  }

  return {
    statusCode: 404,
    canonicalPath: cleanPath,
    title: 'Page Not Found | Auro Water Purifier Services',
    description: 'The requested page could not be found. Browse our water purifier repair and servicing pages.',
    ogType: 'website' as const,
    ogImage: HERO_IMG,
    ogImageAlt: 'Auro Water Purifier Services',
    robots: 'noindex, nofollow',
    entry: undefined,
    isKnown: false,
  };
}

export function injectHeadSeo(
  html: string,
  baseUrl: string,
  pathname: string,
  hasDuplicateQuery: boolean
): {html: string; statusCode: number; robots: string} {
  const meta = resolveServerRouteSeo(pathname, hasDuplicateQuery);
  const canonicalUrl = `${baseUrl}${meta.canonicalPath}`;
  const ogImageUrl = `${baseUrl}${meta.ogImage}`;

  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: BRAND_NAME,
      url: baseUrl,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: BRAND_NAME,
      url: baseUrl,
      description: BRAND_TAGLINE,
    },
  ];

  if (meta.entry?.parentPath && meta.entry.parentName) {
    const crumbs: {name: string; item: string}[] = [];
    if (meta.entry.parentPath !== '/') {
      crumbs.push({name: 'Home', item: `${baseUrl}/`});
    }
    crumbs.push({name: meta.entry.parentName, item: `${baseUrl}${meta.entry.parentPath}`});
    crumbs.push({name: meta.entry.breadcrumbName, item: canonicalUrl});

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: crumb.item,
      })),
    });
  }

  if (meta.entry?.serviceType) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: meta.entry.breadcrumbName,
      description: meta.description,
      serviceType: meta.entry.serviceType,
      url: canonicalUrl,
      provider: {
        '@type': 'Organization',
        name: BRAND_NAME,
        url: baseUrl,
      },
    });
  }

  if (meta.entry?.ogType === 'article' && meta.entry.articlePublished) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: meta.entry.breadcrumbName,
      description: meta.description,
      image: ogImageUrl,
      datePublished: meta.entry.articlePublished,
      dateModified: meta.entry.articleModified || meta.entry.articlePublished,
      mainEntityOfPage: canonicalUrl,
      author: meta.entry.articleAuthor
        ? {'@type': 'Person', name: meta.entry.articleAuthor}
        : {'@type': 'Organization', name: BRAND_NAME},
      publisher: {'@type': 'Organization', name: BRAND_NAME},
    });
  }

  const headTags = [
    `<title>${escapeHtmlAttr(meta.title)}</title>`,
    `<meta data-auro-meta="true" name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta data-auro-meta="true" name="robots" content="${escapeHtmlAttr(meta.robots)}" />`,
    `<link data-auro-meta="true" rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta data-auro-meta="true" property="og:type" content="${meta.ogType}" />`,
    `<meta data-auro-meta="true" property="og:locale" content="en_IN" />`,
    `<meta data-auro-meta="true" property="og:site_name" content="${escapeHtmlAttr(BRAND_NAME)}" />`,
    `<meta data-auro-meta="true" property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta data-auro-meta="true" property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta data-auro-meta="true" property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta data-auro-meta="true" property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    `<meta data-auro-meta="true" property="og:image:alt" content="${escapeHtmlAttr(meta.ogImageAlt)}" />`,
    `<meta data-auro-meta="true" name="twitter:card" content="summary_large_image" />`,
    `<meta data-auro-meta="true" name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta data-auro-meta="true" name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta data-auro-meta="true" name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    ...(meta.canonicalPath === '/'
      ? [`<link rel="preload" as="image" href="${escapeHtmlAttr(HERO_PRELOAD_IMAGE)}" fetchpriority="high" />`]
      : []),
    ...schemas.map((s) => `<script data-auro-ld="true" type="application/ld+json">${safeJsonLd(s)}</script>`),
  ].join('\n    ');

  // Strip base title/meta tags before injecting route-specific tags to prevent duplicates
  const cleanedHtml = html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[^>]*>/gi, '')
    .replace(/<meta\s+name="robots"[^>]*>/gi, '')
    .replace(/<meta\s+property="og:[^"]*"[^>]*>/gi, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>/gi, '');

  const updatedHtml = cleanedHtml.replace('</head>', `    ${headTags}\n  </head>`);
  return {html: updatedHtml, statusCode: meta.statusCode, robots: meta.robots};
}
