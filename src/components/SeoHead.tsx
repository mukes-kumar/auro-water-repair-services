import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {siteConfig} from '../config/siteConfig';
import {siteImages} from '../data/images';

export interface SeoProps {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  ogImageAlt?: string;
  noindex?: boolean;
  schemas?: Record<string, unknown>[];
}

const DUPLICATE_QUERY_KEYS = new Set(['service', 'issue', 'q', 'search', 'category', 'filter', 'page', 'sort']);

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  const existing = document.querySelectorAll<HTMLMetaElement>(selector);
  if (existing.length > 1) {
    for (let i = 1; i < existing.length; i += 1) {
      existing[i].remove();
    }
  }
  let tag = existing[0] ?? null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    tag.setAttribute('data-auro-meta', 'true');
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  path,
  ogType = 'website',
  ogImage = siteImages.heroTechnician.src,
  ogImageAlt = siteImages.heroTechnician.alt,
  noindex = false,
  schemas = [],
}: SeoProps) {
  const location = useLocation();

  useEffect(() => {
    const cleanPath = path === '/' ? '/' : path.replace(/\/+$/, '');
    const fullTitle =
      title.includes(siteConfig.brandShortName) || title.length > 54
        ? title
        : `${title} | ${siteConfig.brandShortName}`;
    document.title = fullTitle;

    const baseOrigin = siteConfig.isDomainConfigured
      ? siteConfig.productionDomain.replace(/\/+$/, '')
      : window.location.origin;
    const canonicalUrl = `${baseOrigin}${cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`}`;
    const absoluteImage = ogImage.startsWith('http') ? ogImage : `${baseOrigin}${ogImage}`;

    const params = new URLSearchParams(location.search);
    const hasDuplicateQuery = Array.from(params.keys()).some((k) => DUPLICATE_QUERY_KEYS.has(k.toLowerCase()));
    const robotsValue = noindex ? 'noindex, nofollow' : hasDuplicateQuery ? 'noindex, follow' : 'index, follow';

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[name="robots"]', 'name', 'robots', robotsValue);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', 'en_IN');
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', siteConfig.brandName);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', absoluteImage);
    upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', ogImageAlt);
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteImage);

    // Deduplicate canonical links
    const canonicals = document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]');
    for (let i = 1; i < canonicals.length; i += 1) {
      canonicals[i].remove();
    }
    let canonical = canonicals[0] ?? null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      canonical.setAttribute('data-auro-meta', 'true');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Replace JSON-LD nodes cleanly on navigation
    document.querySelectorAll('script[data-auro-ld="true"]').forEach((el) => el.remove());

    const baseSchemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: siteConfig.brandName,
        url: baseOrigin,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: siteConfig.brandName,
        url: baseOrigin,
        description: siteConfig.brandTagline,
      },
    ];

    // Add LocalBusiness structured data ONLY when verified contact & address exist
    if (siteConfig.contact.isConfigured && siteConfig.contact.addressLine && siteConfig.contact.phoneE164) {
      const configuredAreas = siteConfig.serviceAreas
        .filter((area) => area.isConfigured)
        .map((area) => ({
          '@type': 'AdministrativeArea',
          name: `${area.locality}, ${area.city}`,
        }));

      baseSchemas.push({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: siteConfig.brandName,
        description: siteConfig.brandTagline,
        url: baseOrigin,
        telephone: siteConfig.contact.phoneE164,
        ...(siteConfig.contact.email ? {email: siteConfig.contact.email} : {}),
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.contact.addressLine,
          addressLocality: siteConfig.contact.primaryCity || siteConfig.contact.cityStatePin,
          ...(siteConfig.contact.primaryState ? {addressRegion: siteConfig.contact.primaryState} : {}),
        },
        ...(configuredAreas.length > 0 ? {areaServed: configuredAreas} : {}),
        ...(siteConfig.contact.serviceHours ? {openingHours: siteConfig.contact.serviceHours} : {}),
      });
    }

    const allSchemas = [...baseSchemas, ...schemas];
    allSchemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-auro-ld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [title, description, path, ogType, ogImage, ogImageAlt, noindex, location.search, schemas]);

  return null;
}

export function buildBreadcrumbSchema(items: {name: string; path: string}[]) {
  const baseOrigin = siteConfig.isDomainConfigured
    ? siteConfig.productionDomain.replace(/\/+$/, '')
    : typeof window !== 'undefined'
      ? window.location.origin
      : siteConfig.productionDomain;

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseOrigin}${item.path}`,
    })),
  };
}
