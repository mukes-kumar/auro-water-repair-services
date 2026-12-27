import {ArrowRight, Info, MapPin, MessageCircle, Phone} from 'lucide-react';
import {Link} from 'react-router-dom';
import {BookingCTA} from '../components/BookingCTA';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {RevealSection} from '../components/MotionPrimitives';
import {buildBreadcrumbSchema, SeoHead} from '../components/SeoHead';
import {siteConfig} from '../config/siteConfig';
import {siteImages} from '../data/images';
import {buildTelUrl, buildWhatsAppUrl} from '../utils/links';

export function ServiceAreasPage() {
  const configuredAreas = siteConfig.serviceAreas.filter((area) => area.isConfigured);
  const templateAreas = siteConfig.serviceAreas.filter((area) => !area.isConfigured);
  const cityLabel = siteConfig.contact.primaryCity;
  const telUrl = buildTelUrl();
  const waUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}, I would like to confirm water purifier service availability in my locality.`
  );

  const missingFields = [
    !siteConfig.isDomainConfigured ? 'Production HTTPS domain' : '',
    !siteConfig.contact.primaryCity ? 'Primary city & state' : '',
    !siteConfig.contact.isConfigured ? 'Verified phone & WhatsApp number' : '',
    !siteConfig.contact.addressLine && siteConfig.contact.serviceAreaMode !== 'service-area-only'
      ? 'Verified street address'
      : '',
    !siteConfig.contact.serviceHours ? 'Opening / dispatch hours' : '',
    configuredAreas.length === 0 ? 'Real localities & pin codes (currently template previews only)' : '',
  ].filter(Boolean);

  return (
    <>
      <SeoHead
        title={
          cityLabel
            ? `Service Areas – RO Repair & Water Purifier Service in ${cityLabel}`
            : 'Service Areas – RO Water Purifier Repair Locations'
        }
        description={
          cityLabel
            ? `Check real localities and pin codes served for RO repair, servicing, filter replacement, and installation in ${cityLabel} before booking.`
            : 'Check the genuine service areas and pin codes configured for Auro Water Purifier Services before booking a technician visit.'
        }
        path="/service-areas"
        ogImage={siteImages.roInstallation.src}
        ogImageAlt={siteImages.roInstallation.alt}
        schemas={[
          buildBreadcrumbSchema([
            {name: 'Home', path: '/'},
            {name: 'Service Areas', path: '/service-areas'},
          ]),
        ]}
      />

      <section className="surface-canvas pt-10 pb-20 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Service Areas'}]} />
          <RevealSection className="max-w-3xl">
            <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Local Service Coverage</p>
            <h1 className="mt-3 text-[clamp(2.15rem,4vw,3.3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#082036] dark:text-white">
              {cityLabel
                ? `RO repair & water purifier service areas in ${cityLabel}.`
                : 'Honest coverage across actual dispatch locations.'}
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
              We publish indexable locality pages only for real neighbourhoods and pin codes where technicians genuinely
              visit customers. No virtual offices, invented branch addresses, or mass-produced doorway pages are listed.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/book-service"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#082036] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f3658] dark:bg-[#22d3ee] dark:text-[#051320] dark:hover:bg-[#67e8f9]"
              >
                Check &amp; Book Visit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={telUrl}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#c6dce6] px-5 text-sm font-semibold text-[#082036] transition-colors hover:bg-[#f2f8fa] dark:border-[#1f4566] dark:text-white dark:hover:bg-[#0d2740]"
              >
                <Phone className="h-4 w-4 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                Call to Confirm Area
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#c6dce6] px-5 text-sm font-semibold text-[#082036] transition-colors hover:bg-[#f2f8fa] dark:border-[#1f4566] dark:text-white dark:hover:bg-[#0d2740]"
              >
                <MessageCircle className="h-4 w-4 text-[#0d9488] dark:text-[#2dd4bf]" aria-hidden="true" />
                Send Locality on WhatsApp
              </a>
            </div>
          </RevealSection>

          {/* Verified NAP Summary (shown strictly when verified details exist) */}
          {siteConfig.contact.isConfigured && (
            <div className="mt-10 rounded-2xl border border-[#d6e6ed] bg-[#f2f8fa] p-6 sm:p-7 dark:border-[#1a3b59] dark:bg-[#0d2740]">
              <h2 className="text-lg font-bold text-[#082036] dark:text-white">{siteConfig.brandName}</h2>
              <dl className="mt-4 grid gap-4 text-sm text-[#3f586e] sm:grid-cols-2 lg:grid-cols-4 dark:text-[#b0c8d9]">
                <div>
                  <dt className="font-semibold text-[#082036] dark:text-white">Phone</dt>
                  <dd className="mt-1 tabular-nums">{siteConfig.contact.phoneDisplay}</dd>
                </div>
                {siteConfig.contact.addressLine && (
                  <div>
                    <dt className="font-semibold text-[#082036] dark:text-white">Address</dt>
                    <dd className="mt-1">
                      {siteConfig.contact.addressLine}
                      {siteConfig.contact.cityStatePin ? `, ${siteConfig.contact.cityStatePin}` : ''}
                    </dd>
                  </div>
                )}
                {siteConfig.contact.serviceHours && (
                  <div>
                    <dt className="font-semibold text-[#082036] dark:text-white">Service Hours</dt>
                    <dd className="mt-1">{siteConfig.contact.serviceHours}</dd>
                  </div>
                )}
                <div>
                  <dt className="font-semibold text-[#082036] dark:text-white">Service Model</dt>
                  <dd className="mt-1">
                    {siteConfig.contact.serviceAreaMode === 'storefront'
                      ? 'Storefront & local visits'
                      : siteConfig.contact.serviceAreaMode === 'hybrid'
                        ? 'Office & doorstep service'
                        : 'Service-area doorstep visits'}
                  </dd>
                </div>
              </dl>
            </div>
          )}

          {/* Missing real business details notice */}
          {missingFields.length > 0 && (
            <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50/75 p-5 text-sm text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-100">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Local business details still awaiting configuration</p>
                  <p className="mt-1 leading-relaxed">
                    To protect accuracy and avoid fabricated locations, update these entries in{' '}
                    <code className="text-[13px]">src/config/siteConfig.ts</code>:
                  </p>
                  <ul className="mt-2 list-inside list-disc space-y-1 text-[13.5px]">
                    {missingFields.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Active Verified Service Areas */}
          {configuredAreas.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#082036] dark:text-white">
                Active locations served
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {configuredAreas.map((area, idx) => (
                  <RevealSection key={area.slug} delay={idx * 0.04}>
                    <Link
                      to={`/service-areas/${area.slug}`}
                      className="group flex h-full flex-col rounded-2xl border border-[#d6e6ed] bg-white p-7 transition-colors hover:border-[#89c4d6] dark:border-[#1a3b59] dark:bg-[#0d2740]"
                    >
                      <MapPin className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                      <h3 className="mt-4 text-xl font-bold text-[#082036] dark:text-white">
                        {area.locality}
                      </h3>
                      <p className="mt-1 text-sm text-[#5a748a] dark:text-[#84a4bc]">
                        {area.city} · Pin codes: <span className="tabular-nums">{area.pinCodes.join(', ')}</span>
                      </p>
                      <p className="mt-4 text-[14.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                        {area.intro}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-[#0369a1] dark:text-[#22d3ee]">
                        View local service details
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </Link>
                  </RevealSection>
                ))}
              </div>
            </div>
          )}

          {/* Template Preview Areas (kept explicitly noindex until configured) */}
          {templateAreas.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-bold tracking-[-0.02em] text-[#082036] dark:text-white">
                Editable locality page templates (noindex until configured)
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#5a748a] dark:text-[#84a4bc]">
                These three starter pages are excluded from <code>sitemap.xml</code> and marked <code>noindex</code>{' '}
                until you replace them with real locations and set <code>isConfigured: true</code>.
              </p>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {templateAreas.map((area, idx) => (
                  <RevealSection key={area.slug} delay={idx * 0.04}>
                    <Link
                      to={`/service-areas/${area.slug}`}
                      className="group flex h-full flex-col rounded-2xl border border-dashed border-[#b6ced9] bg-[#f2f8fa]/70 p-6 transition-colors hover:border-[#0891b2] dark:border-[#1f4566] dark:bg-[#0d2740]/60"
                    >
                      <MapPin className="h-5 w-5 text-[#5a748a] dark:text-[#84a4bc]" aria-hidden="true" />
                      <h3 className="mt-3 text-lg font-bold text-[#082036] dark:text-white">{area.locality}</h3>
                      <p className="mt-1 text-xs text-[#5a748a] dark:text-[#84a4bc]">
                        {area.city} · Pin: <span className="tabular-nums">{area.pinCodes.join(', ')}</span>
                      </p>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                        {area.intro}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-[#0369a1] dark:text-[#22d3ee]">
                        Preview template
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </Link>
                  </RevealSection>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Core Services Available */}
      <section className="surface-subtle border-t border-[#d6e6ed] py-16 sm:py-20 dark:border-[#1a3b59]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#082036] dark:text-white">
            Water purifier services offered across covered areas
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.services.map((svc) => (
              <Link
                key={svc.id}
                to={svc.slug}
                className="group rounded-xl border border-[#d6e6ed] bg-white p-4 transition-colors hover:border-[#89b9cc] dark:border-[#1a3b59] dark:bg-[#091d30]"
              >
                <span className="text-sm font-bold text-[#082036] group-hover:text-[#0369a1] dark:text-white dark:group-hover:text-[#22d3ee]">
                  {svc.title}
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5a748a] dark:text-[#84a4bc]">
                  {svc.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
