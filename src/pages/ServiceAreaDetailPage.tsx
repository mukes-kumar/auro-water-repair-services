import {ArrowRight, CheckCircle2, Info, MapPin, MessageCircle, Phone, Wrench} from 'lucide-react';
import {Link, useParams} from 'react-router-dom';
import {BookingCTA} from '../components/BookingCTA';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {RevealSection} from '../components/MotionPrimitives';
import {buildBreadcrumbSchema, SeoHead} from '../components/SeoHead';
import {siteConfig} from '../config/siteConfig';
import {siteImages} from '../data/images';
import {buildTelUrl, buildWhatsAppUrl} from '../utils/links';
import {NotFoundPage} from './NotFoundPage';

export function ServiceAreaDetailPage() {
  const {slug} = useParams();
  const area = siteConfig.serviceAreas.find((entry) => entry.slug === slug);

  if (!area) {
    return <NotFoundPage />;
  }

  const telUrl = buildTelUrl();
  const waUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}, I am looking for water purifier service in ${area.locality}, ${area.city}.`
  );

  const recommendedServices = area.recommendedServiceIds?.length
    ? area.recommendedServiceIds
        .map((id) => siteConfig.services.find((s) => s.id === id))
        .filter((s): s is NonNullable<typeof s> => Boolean(s))
    : siteConfig.services.slice(0, 4);

  const pageTitle = area.isConfigured
    ? `RO Repair & Water Purifier Service in ${area.locality}, ${area.city}`
    : `Service Area Template – ${area.locality}`;

  const pageDescription = area.isConfigured
    ? `Book RO repair, servicing, filter replacement, leakage repair, and water purifier installation in ${area.locality}, ${area.city}. Pin codes served: ${area.pinCodes.join(', ')}.`
    : `Reusable local service area template for ${area.locality}, ${area.city}. Marked noindex until real localities and pin codes are configured.`;

  const schemas: Record<string, unknown>[] = [
    buildBreadcrumbSchema([
      {name: 'Home', path: '/'},
      {name: 'Service Areas', path: '/service-areas'},
      {name: area.locality, path: `/service-areas/${area.slug}`},
    ]),
  ];

  if (area.isConfigured) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `Water purifier service in ${area.locality}, ${area.city}`,
      serviceType: `RO repair in ${area.city}`,
      areaServed: {
        '@type': 'AdministrativeArea',
        name: `${area.locality}, ${area.city}`,
      },
      provider: {
        '@type': 'Organization',
        name: siteConfig.brandName,
      },
    });
  }

  return (
    <>
      <SeoHead
        title={pageTitle}
        description={pageDescription}
        path={`/service-areas/${area.slug}`}
        ogImage={siteImages.roInstallation.src}
        ogImageAlt={siteImages.roInstallation.alt}
        noindex={!area.isConfigured}
        schemas={schemas}
      />

      <section className="surface-canvas pt-10 pb-20 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <Breadcrumbs
            items={[
              {label: 'Home', to: '/'},
              {label: 'Service Areas', to: '/service-areas'},
              {label: area.locality},
            ]}
          />

          <RevealSection className="max-w-3xl">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0891b2] dark:text-[#22d3ee]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>
                {area.city}
                {area.state ? `, ${area.state}` : ''} · Pin codes:{' '}
                <span className="tabular-nums">{area.pinCodes.join(', ')}</span>
              </span>
            </div>
            <h1 className="mt-3 text-[clamp(2rem,3.8vw,3.1rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#082036] dark:text-white">
              {area.isConfigured
                ? `Water purifier service & RO repair in ${area.locality}, ${area.city}`
                : `Local Template: ${area.locality}`}
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">{area.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/book-service"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#082036] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f3658] dark:bg-[#22d3ee] dark:text-[#051320] dark:hover:bg-[#67e8f9]"
              >
                Book Service in {area.isConfigured ? area.locality : 'This Area'}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={telUrl}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#c6dce6] px-5 text-sm font-semibold text-[#082036] transition-colors hover:bg-[#f2f8fa] dark:border-[#1f4566] dark:text-white dark:hover:bg-[#0d2740]"
              >
                <Phone className="h-4 w-4 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#c6dce6] px-5 text-sm font-semibold text-[#082036] transition-colors hover:bg-[#f2f8fa] dark:border-[#1f4566] dark:text-white dark:hover:bg-[#0d2740]"
              >
                <MessageCircle className="h-4 w-4 text-[#0d9488] dark:text-[#2dd4bf]" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </RevealSection>

          {!area.isConfigured && (
            <div className="mt-8 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/75 p-4 text-sm text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-100">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
              <p>
                This template route is automatically marked <code>noindex, follow</code> and excluded from{' '}
                <code>sitemap.xml</code> until you replace it with unique real coverage details, set{' '}
                <code>isConfigured: true</code> in <code>src/config/siteConfig.ts</code>, and add the slug to{' '}
                <code>ROUTE_SEO_MANIFEST</code> in <code>serverSeo.ts</code>.
              </p>
            </div>
          )}

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <RevealSection className="rounded-2xl border border-[#d6e6ed] bg-[#f2f8fa] p-6 sm:p-7 dark:border-[#1a3b59] dark:bg-[#0d2740]">
              <h2 className="text-lg font-bold text-[#082036] dark:text-white">Local water &amp; supply notes</h2>
              <ul className="mt-4 space-y-3 text-sm text-[#3f586e] dark:text-[#b0c8d9]">
                {area.waterNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0891b2] dark:text-[#22d3ee]"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </RevealSection>

            {area.commonPurifierSetups && area.commonPurifierSetups.length > 0 && (
              <RevealSection
                delay={0.04}
                className="rounded-2xl border border-[#d6e6ed] bg-white p-6 sm:p-7 dark:border-[#1a3b59] dark:bg-[#091d30]"
              >
                <Wrench className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                <h2 className="mt-3 text-lg font-bold text-[#082036] dark:text-white">Common purifier setups</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#3f586e] dark:text-[#b0c8d9]">
                  {area.commonPurifierSetups.map((setup) => (
                    <li key={setup} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0891b2] dark:text-[#22d3ee]"
                        aria-hidden="true"
                      />
                      <span>{setup}</span>
                    </li>
                  ))}
                </ul>
              </RevealSection>
            )}

            <RevealSection
              delay={0.08}
              className="flex flex-col rounded-2xl border border-[#d6e6ed] bg-white p-6 sm:p-7 dark:border-[#1a3b59] dark:bg-[#091d30]"
            >
              <h2 className="text-lg font-bold text-[#082036] dark:text-white">Availability &amp; scheduling</h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                {area.travelNote}
              </p>
              {siteConfig.contact.isConfigured && (
                <div className="mt-5 space-y-1 border-t border-[#d6e6ed] pt-4 text-xs text-[#5a748a] dark:border-[#1a3b59] dark:text-[#84a4bc]">
                  <p className="font-semibold text-[#082036] dark:text-white">{siteConfig.brandName}</p>
                  <p className="tabular-nums">{siteConfig.contact.phoneDisplay}</p>
                  {siteConfig.contact.addressLine && (
                    <p>
                      {siteConfig.contact.addressLine}
                      {siteConfig.contact.cityStatePin ? `, ${siteConfig.contact.cityStatePin}` : ''}
                    </p>
                  )}
                  {siteConfig.contact.serviceHours && <p>{siteConfig.contact.serviceHours}</p>}
                </div>
              )}
              <Link
                to="/book-service"
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-[#0369a1] hover:underline dark:text-[#22d3ee]"
              >
                Request service visit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </RevealSection>
          </div>

          {/* Internal links to relevant services */}
          <div className="mt-14 border-t border-[#d6e6ed] pt-12 dark:border-[#1a3b59]">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#082036] dark:text-white">
              {area.isConfigured
                ? `Popular water purifier services in ${area.locality}`
                : 'Relevant service pages'}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {recommendedServices.map((svc) => (
                <Link
                  key={svc.id}
                  to={svc.slug}
                  className="group flex flex-col rounded-xl border border-[#d6e6ed] bg-[#f2f8fa] p-5 transition-colors hover:border-[#89b9cc] dark:border-[#1a3b59] dark:bg-[#0d2740]"
                >
                  <span className="text-sm font-bold text-[#082036] group-hover:text-[#0369a1] dark:text-white dark:group-hover:text-[#22d3ee]">
                    {svc.title}
                  </span>
                  <span className="mt-2 text-xs leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                    {svc.shortDescription}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-[#0369a1] dark:text-[#22d3ee]">
                    View service
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
