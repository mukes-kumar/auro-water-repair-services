import {ArrowRight, Check, Info, MessageCircle, Phone, ShieldAlert} from 'lucide-react';
import {Link} from 'react-router-dom';
import {BookingCTA} from '../components/BookingCTA';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {FAQAccordion} from '../components/FAQAccordion';
import {RevealSection} from '../components/MotionPrimitives';
import {buildBreadcrumbSchema, SeoHead} from '../components/SeoHead';
import {siteConfig} from '../config/siteConfig';
import {siteImages} from '../data/images';
import {buildTelUrl, buildWhatsAppUrl} from '../utils/links';

const MAINTENANCE_PROCESS = [
  {
    step: '01',
    title: 'Share model & water source',
    detail: 'Tell us your purifier type (RO, UV, UF, or RO+UV), approximate daily usage, and whether supply is municipal, borewell, or mixed.',
  },
  {
    step: '02',
    title: 'Baseline condition inspection',
    detail: 'A technician checks current output flow, fittings, pre-filter loading, electrical safety, and tank hygiene first.',
  },
  {
    step: '03',
    title: 'Tailored schedule & quote',
    detail: 'Instead of a rigid universal plan, we propose upkeep frequency and compatible service scope with clear cost approval before work starts.',
  },
  {
    step: '04',
    title: 'Documented preventive visits',
    detail: 'Each planned visit tracks flow changes, early leaks, and filter condition so replacements happen based on need rather than guesswork.',
  },
];

const MAINTENANCE_FAQS = [
  {
    question: 'Why do your maintenance plans show "Request a Quote" instead of fixed prices?',
    answer:
      'Cartridge formats, membrane ratings, water hardness, and number of units vary across homes and offices. Quoting after confirming your purifier model avoids misleading flat-rate prices or surprise exclusions later.',
  },
  {
    question: 'Do maintenance plans guarantee zero breakdowns or free unlimited parts?',
    answer:
      'No. Preventive maintenance helps catch early wear, silt loading, and minor leaks sooner, but exact inclusions, spare-part costs, and any applicable service terms are clearly confirmed in writing before you choose a plan.',
  },
  {
    question: 'Can small offices, clinics, or shared kitchens request a custom schedule?',
    answer:
      'Yes. Higher-consumption setups often benefit from tailored inspection intervals suited to their daily water usage and multiple purifier units.',
  },
  {
    question: 'Are these manufacturer AMC plans?',
    answer:
      'No. Auro Water Purifier Services is an independent water purifier repair and maintenance provider. We do not offer official manufacturer-authorized AMC plans unless explicitly confirmed.',
  },
];

export function MaintenancePlansPage() {
  const waUrl = buildWhatsAppUrl('Hello Auro Water Purifier Services, I would like a quote for a Water Purifier Maintenance Plan.');
  const telUrl = buildTelUrl();

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: MAINTENANCE_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="Water Purifier Maintenance Plans | Request a Quote"
        description="Compare one-time RO servicing, periodic maintenance, filter replacement services, and custom purifier maintenance plans tailored to your water usage."
        path="/services/maintenance-plans"
        ogImage={siteImages.roPureWater.src}
        ogImageAlt={siteImages.roPureWater.alt}
        schemas={[
          buildBreadcrumbSchema([
            {name: 'Home', path: '/'},
            {name: 'Services', path: '/services'},
            {name: 'Maintenance Plans', path: '/services/maintenance-plans'},
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Water Purifier Maintenance Plans',
            serviceType: 'Water purifier preventive maintenance plans',
            provider: {'@type': 'Organization', name: siteConfig.brandName},
          },
          faqSchema,
        ]}
      />

      <section className="surface-canvas pt-10 pb-20 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Breadcrumbs
            items={[
              {label: 'Home', to: '/'},
              {label: 'Services', to: '/services'},
              {label: 'Maintenance Plans'},
            ]}
          />

          <RevealSection className="max-w-3xl">
            <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Maintenance Plans</p>
            <h1 className="mt-3 text-[clamp(2.15rem,4vw,3.3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#082036] dark:text-white">
              Water purifier maintenance plans built around your actual usage.
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
              Every household and workplace draws water differently — municipal supply, borewell water, tanker blends,
              and family size all affect how quickly filters load up. Compare our upkeep formats below and request a
              straightforward quote tailored to your exact purifier model.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/book-service?service=maintenance-plans"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#082036] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f3658] dark:bg-[#22d3ee] dark:text-[#051320] dark:hover:bg-[#67e8f9]"
              >
                Request a Plan Quote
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
                WhatsApp
              </a>
            </div>
          </RevealSection>

          {!siteConfig.pricingConfigured && (
            <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#bfe5ee] bg-[#f0f9fb] p-4 text-sm text-[#082036] dark:border-[#1f4566] dark:bg-[#091d30] dark:text-[#b0c8d9]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
              <p>
                No prices are invented here — all options show <strong>Request a Quote</strong> until verified pricing is
                added inside <code className="text-[13px]">src/config/siteConfig.ts</code>. Exact cost depends on your
                purifier model and agreed part scope.
              </p>
            </div>
          )}

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {siteConfig.maintenancePlans.map((plan) => (
              <RevealSection
                key={plan.id}
                className={`flex flex-col rounded-2xl border p-6 sm:p-7 ${
                  plan.recommended
                    ? 'border-[#0891b2] bg-[#f0f9fb] dark:border-[#22d3ee] dark:bg-[#0d2740]'
                    : 'border-[#d6e6ed] bg-white dark:border-[#1a3b59] dark:bg-[#091d30]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-lg font-bold text-[#082036] dark:text-white">{plan.name}</h2>
                  {plan.recommended && (
                    <span className="text-xs font-semibold text-[#0891b2] dark:text-[#22d3ee]">Flexible</span>
                  )}
                </div>
                <p className="mt-4 font-[Manrope] text-2xl font-extrabold text-[#082036] dark:text-white">
                  {plan.priceLabel}
                </p>
                <p className="mt-1 text-xs text-[#5a748a] dark:text-[#84a4bc]">{plan.cadence}</p>
                <p className="mt-4 text-[14px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">{plan.summary}</p>
                <ul className="mt-6 space-y-2.5 border-t border-[#d6e6ed] pt-5 text-[13.5px] text-[#082036] dark:border-[#1a3b59] dark:text-[#e1f0f7]">
                  {plan.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/book-service?service=${encodeURIComponent('maintenance-plans')}&issue=${encodeURIComponent(`Interested in: ${plan.name}`)}`}
                  className={`mt-8 inline-flex min-h-[46px] items-center justify-center rounded-lg px-4 text-sm font-semibold transition-colors ${
                    plan.recommended
                      ? 'bg-[#082036] text-white hover:bg-[#0f3658] dark:bg-[#22d3ee] dark:text-[#051320] dark:hover:bg-[#67e8f9]'
                      : 'border border-[#c6dce6] text-[#082036] hover:bg-[#f2f8fa] dark:border-[#1f4566] dark:text-white dark:hover:bg-[#143554]'
                  }`}
                >
                  Request a Quote
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="surface-subtle border-t border-[#d6e6ed] py-20 sm:py-24 dark:border-[#1a3b59]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection className="max-w-3xl">
            <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">How It Works</p>
            <h2 className="mt-2 text-[clamp(1.7rem,3vw,2.25rem)] font-bold tracking-[-0.025em] text-[#082036] dark:text-white">
              Setting up a sensible maintenance schedule
            </h2>
          </RevealSection>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MAINTENANCE_PROCESS.map((item) => (
              <RevealSection
                key={item.step}
                className="rounded-2xl border border-[#d6e6ed] bg-white p-6 dark:border-[#1a3b59] dark:bg-[#091d30]"
              >
                <span className="font-[Manrope] text-sm font-extrabold tabular-nums text-[#0891b2] dark:text-[#22d3ee]">
                  {item.step}
                </span>
                <h3 className="mt-3 text-[17px] font-bold text-[#082036] dark:text-white">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">{item.detail}</p>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* When to consider a maintenance plan */}
      <section className="surface-canvas border-t border-[#d6e6ed] py-16 sm:py-20 dark:border-[#1a3b59]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <div className="rounded-2xl border border-[#d6e6ed] bg-[#f2f8fa] p-6 sm:p-8 dark:border-[#1a3b59] dark:bg-[#0d2740]">
            <div className="flex items-center gap-2 text-[#0891b2] dark:text-[#22d3ee]">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
              <p className="text-[13px] font-semibold">Honest Upkeep Guidance</p>
            </div>
            <h2 className="mt-2 text-xl font-bold text-[#082036] dark:text-white">
              When a recurring plan makes sense — and when one-time service is enough
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
              Low-usage homes on clean municipal supply often do well with occasional one-time RO servicing. Households
              using borewell or tanker water, high-consumption families, clinics, and shared offices benefit more from
              scheduled checks that spot silt loading, rising reject flow, and minor drips early.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#d6e6ed] pt-5 text-sm font-semibold dark:border-[#1a3b59]">
              <Link
                to="/services/ro-servicing"
                className="inline-flex items-center gap-1.5 text-[#0369a1] hover:underline dark:text-[#22d3ee]"
              >
                RO Water Purifier Servicing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services/filter-replacement"
                className="inline-flex items-center gap-1.5 text-[#0369a1] hover:underline dark:text-[#22d3ee]"
              >
                RO Filter Replacement
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services/ro-repair"
                className="inline-flex items-center gap-1.5 text-[#0369a1] hover:underline dark:text-[#22d3ee]"
              >
                RO Water Purifier Repair
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/blog/when-to-schedule-ro-maintenance"
                className="inline-flex items-center gap-1.5 text-[#0369a1] hover:underline dark:text-[#22d3ee]"
              >
                Signs your purifier needs servicing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="surface-subtle border-t border-[#d6e6ed] py-20 sm:py-24 dark:border-[#1a3b59]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <RevealSection className="mb-8">
            <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Plan FAQs</p>
            <h2 className="mt-2 text-[clamp(1.65rem,3vw,2.2rem)] font-bold tracking-[-0.025em] text-[#082036] dark:text-white">
              Common questions about maintenance plans
            </h2>
          </RevealSection>
          <FAQAccordion items={MAINTENANCE_FAQS} />
        </div>
      </section>

      <BookingCTA
        title="Not sure which maintenance option fits your unit?"
        description="Share your purifier model and approximate daily usage and we will recommend a straightforward upkeep schedule."
        servicePreset="maintenance-plans"
      />
    </>
  );
}
