import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Droplets,
  MessageCircle,
  Phone,
  Wrench,
} from 'lucide-react';
import {Link} from 'react-router-dom';
import {siteConfig} from '../config/siteConfig';
import {DEFAULT_BLOG_POSTS} from '../data/blogPosts';
import {buildTelUrl, buildWhatsAppUrl} from '../utils/links';
import {BookingCTA} from './BookingCTA';
import {Breadcrumbs} from './Breadcrumbs';
import {FAQAccordion, type FAQItem} from './FAQAccordion';
import {RevealSection} from './MotionPrimitives';
import {SafeImage} from './SafeImage';
import {buildBreadcrumbSchema, SeoHead} from './SeoHead';

export interface ServiceDetailItem {
  title: string;
  possibleCauses: string;
  diagnosis: string;
}

export interface ServiceProcessStep {
  title: string;
  detail: string;
}

export interface ServiceComponentItem {
  name: string;
  detail: string;
}

export interface ServiceDetailTemplateProps {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  imageSrc: string;
  imageAlt: string;
  bookingPreset: string;
  ctaLabel?: string;
  whatsappMessage: string;
  sectionHeading: string;
  sectionSubcopy?: string;
  items: ServiceDetailItem[];
  processHeading?: string;
  processIntro?: string;
  processSteps?: ServiceProcessStep[];
  componentsHeading?: string;
  componentsIntro?: string;
  componentsList?: ServiceComponentItem[];
  whenToCallHeading?: string;
  whenToCallItems?: string[];
  checklistHeading?: string;
  checklistItems?: string[];
  noteBox?: string;
  relatedServiceIds?: string[];
  faqs: FAQItem[];
}

export function ServiceDetailTemplate({
  slug,
  seoTitle,
  seoDescription,
  eyebrow,
  headline,
  intro,
  imageSrc,
  imageAlt,
  bookingPreset,
  ctaLabel = 'Book a Service',
  whatsappMessage,
  sectionHeading,
  sectionSubcopy,
  items,
  processHeading,
  processIntro,
  processSteps,
  componentsHeading,
  componentsIntro,
  componentsList,
  whenToCallHeading,
  whenToCallItems,
  checklistHeading,
  checklistItems,
  noteBox,
  relatedServiceIds,
  faqs,
}: ServiceDetailTemplateProps) {
  const waUrl = buildWhatsAppUrl(whatsappMessage);
  const telUrl = buildTelUrl();

  const relatedServices = relatedServiceIds?.length
    ? relatedServiceIds
        .map((id) => siteConfig.services.find((s) => s.id === id))
        .filter((s): s is NonNullable<typeof s> => Boolean(s) && s!.slug !== slug)
    : siteConfig.services.filter((s) => s.slug !== slug).slice(0, 3);

  const matchedGuides = DEFAULT_BLOG_POSTS.filter((p) => p.relatedServicePath === slug);
  const relatedGuides = (matchedGuides.length > 0 ? matchedGuides : DEFAULT_BLOG_POSTS).slice(0, 2);

  const schemas: Record<string, unknown>[] = [
    buildBreadcrumbSchema([
      {name: 'Home', path: '/'},
      {name: 'Services', path: '/services'},
      {name: eyebrow, path: slug},
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: eyebrow,
      description: seoDescription,
      serviceType: seoTitle,
      provider: {'@type': 'Organization', name: siteConfig.brandName},
    },
  ];

  if (faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return (
    <>
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        path={slug}
        ogImage={imageSrc}
        ogImageAlt={imageAlt}
        schemas={schemas}
      />

      {/* Hero */}
      <section className="surface-canvas pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Breadcrumbs
            items={[
              {label: 'Home', to: '/'},
              {label: 'Services', to: '/services'},
              {label: eyebrow},
            ]}
          />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <RevealSection className="lg:col-span-6">
              <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">{eyebrow}</p>
              <h1 className="mt-3 text-[clamp(2.1rem,3.9vw,3.2rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#082036] dark:text-white">
                {headline}
              </h1>
              <p className="mt-5 max-w-[56ch] text-[16px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                {intro}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={`/book-service?service=${encodeURIComponent(bookingPreset)}`}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#082036] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f3658] dark:bg-[#22d3ee] dark:text-[#051320] dark:hover:bg-[#67e8f9]"
                >
                  {ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={telUrl}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#c6dce6] px-5 text-sm font-semibold text-[#082036] transition-colors hover:bg-[#f2f8fa] dark:border-[#1f4566] dark:text-white dark:hover:bg-[#0d2740]"
                >
                  <Phone className="h-4 w-4 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                  Call Now
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#c6dce6] px-5 text-sm font-semibold text-[#082036] transition-colors hover:bg-[#f2f8fa] dark:border-[#1f4566] dark:text-white dark:hover:bg-[#0d2740]"
                >
                  <MessageCircle className="h-4 w-4 text-[#0d9488] dark:text-[#2dd4bf]" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </RevealSection>

            <RevealSection delay={0.1} className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-[#d6e6ed] bg-[#def2f7] dark:border-[#1a3b59] dark:bg-[#0d2740]">
                <SafeImage
                  src={imageSrc}
                  alt={imageAlt}
                  width={1200}
                  height={900}
                  priority
                  className="h-full w-full object-cover"
                  containerClassName="h-full w-full"
                />
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Common Symptoms & Possible Causes */}
      <section className="surface-subtle border-t border-b border-[#d6e6ed] py-20 sm:py-24 dark:border-[#1a3b59]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection className="max-w-3xl">
            <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.025em] text-[#082036] dark:text-white">
              {sectionHeading}
            </h2>
            {sectionSubcopy && (
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                {sectionSubcopy}
              </p>
            )}
          </RevealSection>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => (
              <RevealSection
                key={item.title}
                delay={idx * 0.03}
                className="flex flex-col rounded-2xl border border-[#d6e6ed] bg-white p-6 dark:border-[#1a3b59] dark:bg-[#0d2740]"
              >
                <Droplets className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                <h3 className="mt-4 text-[18px] font-bold tracking-[-0.015em] text-[#082036] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                  <strong className="text-[#082036] dark:text-white">Possible causes:</strong> {item.possibleCauses}
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                  <strong className="text-[#082036] dark:text-white">What we check:</strong> {item.diagnosis}
                </p>
                <Link
                  to={`/book-service?service=${encodeURIComponent(bookingPreset)}`}
                  className="mt-auto pt-5 text-sm font-semibold text-[#0369a1] hover:underline dark:text-[#22d3ee]"
                >
                  Request inspection
                </Link>
              </RevealSection>
            ))}
          </div>

          {noteBox && (
            <div className="mt-10 rounded-xl border border-[#bfe5ee] bg-[#f0f9fb] p-5 text-sm leading-relaxed text-[#082036] dark:border-[#1f4566] dark:bg-[#091d30] dark:text-[#b0c8d9]">
              {noteBox}
            </div>
          )}
        </div>
      </section>

      {/* Inspection & Repair Process */}
      {processSteps && processSteps.length > 0 && (
        <section className="surface-canvas py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <RevealSection className="max-w-3xl">
              <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Step-by-Step Process</p>
              <h2 className="mt-2 text-[clamp(1.7rem,3vw,2.3rem)] font-bold tracking-[-0.025em] text-[#082036] dark:text-white">
                {processHeading || 'How our inspection and service process works'}
              </h2>
              {processIntro && (
                <p className="mt-3 text-[15.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                  {processIntro}
                </p>
              )}
            </RevealSection>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, idx) => (
                <RevealSection
                  key={step.title}
                  delay={idx * 0.04}
                  className="rounded-2xl border border-[#d6e6ed] bg-[#f2f8fa] p-6 dark:border-[#1a3b59] dark:bg-[#0d2740]"
                >
                  <span className="font-[Manrope] text-sm font-extrabold tabular-nums text-[#0891b2] dark:text-[#22d3ee]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-[17px] font-bold tracking-[-0.015em] text-[#082036] dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                    {step.detail}
                  </p>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Compatible Components & Replacement Considerations */}
      {componentsList && componentsList.length > 0 && (
        <section className="surface-subtle border-t border-[#d6e6ed] py-20 sm:py-24 dark:border-[#1a3b59]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <RevealSection className="lg:col-span-5">
                <Wrench className="h-6 w-6 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                <h2 className="mt-4 text-[clamp(1.65rem,3vw,2.2rem)] font-bold tracking-[-0.025em] text-[#082036] dark:text-white">
                  {componentsHeading || 'Compatible components & replacement considerations'}
                </h2>
                {componentsIntro && (
                  <p className="mt-4 text-[15.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                    {componentsIntro}
                  </p>
                )}
                <p className="mt-4 text-sm leading-relaxed text-[#5a748a] dark:text-[#84a4bc]">
                  Exact compatibility and replacement needs depend on your purifier brand, model, water source, and on-site
                  inspection. We explain options and expected estimates before replacing any part.
                </p>
              </RevealSection>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {componentsList.map((comp) => (
                  <div
                    key={comp.name}
                    className="rounded-xl border border-[#d6e6ed] bg-white p-5 dark:border-[#1a3b59] dark:bg-[#091d30]"
                  >
                    <h3 className="text-[15.5px] font-bold text-[#082036] dark:text-white">{comp.name}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                      {comp.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Checklist (when provided) */}
      {checklistHeading && checklistItems && checklistItems.length > 0 && (
        <section className="surface-canvas border-t border-[#d6e6ed] py-20 sm:py-24 dark:border-[#1a3b59]">
          <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
            <RevealSection>
              <h2 className="text-[clamp(1.7rem,3vw,2.25rem)] font-bold tracking-[-0.025em] text-[#082036] dark:text-white">
                {checklistHeading}
              </h2>
            </RevealSection>
            <ul className="mt-8 divide-y divide-[#d6e6ed] border-t border-b border-[#d6e6ed] dark:divide-[#1a3b59] dark:border-[#1a3b59]">
              {checklistItems.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3.5 py-4 text-[15.5px] text-[#082036] dark:text-[#e6f3f8]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0891b2] dark:text-[#22d3ee]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* When to Call a Professional Technician */}
      {whenToCallItems && whenToCallItems.length > 0 && (
        <section className="surface-canvas border-t border-[#d6e6ed] py-20 sm:py-24 dark:border-[#1a3b59]">
          <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
            <RevealSection>
              <div className="flex items-center gap-2.5 text-[#0891b2] dark:text-[#22d3ee]">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                <p className="text-[13px] font-semibold">Safety &amp; Service Guidance</p>
              </div>
              <h2 className="mt-2 text-[clamp(1.65rem,3vw,2.2rem)] font-bold tracking-[-0.025em] text-[#082036] dark:text-white">
                {whenToCallHeading || 'When to call a professional technician'}
              </h2>
            </RevealSection>
            <ul className="mt-7 grid gap-3.5 sm:grid-cols-2">
              {whenToCallItems.map((trigger) => (
                <li
                  key={trigger}
                  className="flex items-start gap-3 rounded-xl border border-[#d6e6ed] bg-[#f2f8fa] p-4 text-[14.5px] leading-relaxed text-[#082036] dark:border-[#1a3b59] dark:bg-[#0d2740] dark:text-[#e1f0f7]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0891b2] dark:text-[#22d3ee]"
                    aria-hidden="true"
                  />
                  <span>{trigger}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Service FAQs */}
      {faqs.length > 0 && (
        <section className="surface-subtle border-t border-[#d6e6ed] py-20 sm:py-24 dark:border-[#1a3b59]">
          <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
            <RevealSection className="mb-8">
              <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Service FAQs</p>
              <h2 className="mt-2 text-[clamp(1.65rem,3vw,2.2rem)] font-bold tracking-[-0.025em] text-[#082036] dark:text-white">
                Common questions about {eyebrow.toLowerCase()}
              </h2>
            </RevealSection>
            <FAQAccordion items={faqs} />
          </div>
        </section>
      )}

      {/* Curated Related Services & Helpful Guides */}
      <section className="surface-canvas border-t border-[#d6e6ed] py-16 sm:py-20 dark:border-[#1a3b59]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Related Services</p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#082036] dark:text-white">
                Explore closely related purifier services
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {relatedServices.map((svc) => (
                  <Link
                    key={svc.id}
                    to={svc.slug}
                    className="group flex flex-col rounded-xl border border-[#d6e6ed] bg-[#f2f8fa] p-4 transition-colors hover:border-[#89b9cc] dark:border-[#1a3b59] dark:bg-[#0d2740] dark:hover:border-[#2a5c80]"
                  >
                    <span className="text-sm font-bold text-[#082036] group-hover:text-[#0369a1] dark:text-white dark:group-hover:text-[#22d3ee]">
                      {svc.shortTitle}
                    </span>
                    <span className="mt-1.5 text-xs leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                      {svc.shortDescription}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-[#0369a1] dark:text-[#22d3ee]">
                      View service
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Helpful Guides</p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#082036] dark:text-white">
                Read before you book
              </h2>
              <div className="mt-6 space-y-3">
                {relatedGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    to={`/blog/${guide.slug}`}
                    className="group flex items-start justify-between gap-4 rounded-xl border border-[#d6e6ed] bg-white p-4 transition-colors hover:border-[#89b9cc] dark:border-[#1a3b59] dark:bg-[#091d30] dark:hover:border-[#2a5c80]"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#082036] group-hover:text-[#0369a1] dark:text-white dark:group-hover:text-[#22d3ee]">
                        {guide.title}
                      </p>
                      <p className="mt-1 text-xs text-[#5a748a] dark:text-[#84a4bc]">{guide.readTime}</p>
                    </div>
                    <ArrowRight
                      className="mt-1 h-4 w-4 shrink-0 text-[#0891b2] transition-transform group-hover:translate-x-0.5 dark:text-[#22d3ee]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
                <Link
                  to="/service-areas"
                  className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#0369a1] hover:underline dark:text-[#22d3ee]"
                >
                  Check service availability &amp; localities
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA servicePreset={bookingPreset} />
    </>
  );
}
