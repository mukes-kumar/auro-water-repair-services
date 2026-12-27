import {AlertCircle, ArrowRight, CheckCircle2, Droplets, MapPin, ShieldCheck, Wrench} from 'lucide-react';
import {Link} from 'react-router-dom';
import {BookingCTA} from '../components/BookingCTA';
import {FAQAccordion} from '../components/FAQAccordion';
import {HeroSection} from '../components/HeroSection';
import {RevealSection} from '../components/MotionPrimitives';
import {RoComponentsDiagram} from '../components/RoComponentsDiagram';
import {SeoHead} from '../components/SeoHead';
import {ServiceGrid} from '../components/ServiceGrid';
import {TestimonialSection} from '../components/TestimonialSection';
import {WhyChooseUs} from '../components/WhyChooseUs';
import {siteConfig} from '../config/siteConfig';

const workflowSteps = [
  {
    step: '01',
    title: 'Book a Service',
    desc: 'Share your purifier type, model if known, symptom, and locality online or via WhatsApp.',
  },
  {
    step: '02',
    title: 'Technician Inspection',
    desc: 'The unit, inlet pressure, filters, tubing, and electrical parts are checked carefully.',
  },
  {
    step: '03',
    title: 'Repair or Replacement',
    desc: 'After explaining the issue and estimate, approved repairs or compatible swaps are completed.',
  },
  {
    step: '04',
    title: 'Final Testing',
    desc: 'Output flow, auto-shutoff, drain routing, and leak tightness are verified before wrapping up.',
  },
];

const whenToCall = [
  'Drinking water output slows noticeably or stops filling the storage tank.',
  'Water drips from under-sink housings, push-fit joints, or wall brackets.',
  'Reject water continues draining long after the storage tank appears full.',
  'Taste, smell, or visual clarity changes unexpectedly from your usual supply.',
  'The booster pump sounds louder than normal, vibrates, or cycles rapidly.',
  'An electrical switch, adapter, or UV indicator shows a persistent warning.',
];

export function HomePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: siteConfig.faqs.map((faq) => ({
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
        title="Auro Water Purifier Repair & Service | RO Repair & Maintenance"
        description="Book water purifier repair, RO servicing, filter replacement, membrane checks and installation. Contact our team for service availability and estimates."
        path="/"
        schemas={[faqSchema]}
      />

      <HeroSection />

      {/* 1. Service Highlights Strip */}
      <section className="surface-subtle border-t border-[#d6e6ed] py-7 dark:border-[#1a3b59]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-5 text-sm font-medium text-[#082036] sm:grid-cols-2 lg:grid-cols-4 dark:text-[#e1f0f7]">
            {[
              {icon: Wrench, label: 'RO, UV & UF troubleshooting'},
              {icon: Droplets, label: 'Compatible filter & membrane swaps'},
              {icon: ShieldCheck, label: 'Inspection & estimate before work'},
              {icon: CheckCircle2, label: 'Independent multi-model service'},
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3">
                  <Icon className="h-4.5 w-4.5 shrink-0 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Popular RO Repair Services */}
      <ServiceGrid />

      {/* 3. Common Purifier Problems (Symptom Cards) */}
      <section className="surface-canvas py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Common Problems</p>
              <h2 className="mt-2.5 text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#082036] dark:text-white">
                Spot the symptom — we preselect the right service.
              </h2>
            </div>
            <Link
              to="/services/ro-repair"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369a1] hover:underline whitespace-nowrap dark:text-[#22d3ee]"
            >
              Read troubleshooting guide
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </RevealSection>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.commonSymptoms.map((symptom, idx) => (
              <RevealSection key={symptom.title} delay={idx * 0.04}>
                <Link
                  to={`/book-service?service=${encodeURIComponent(symptom.serviceId)}&issue=${encodeURIComponent(symptom.title)}`}
                  className="group flex h-full flex-col rounded-2xl border border-[#d6e6ed] bg-white p-6 transition-colors hover:border-[#89c4d6] dark:border-[#1a3b59] dark:bg-[#0d2740] dark:hover:border-[#2a5c84]"
                >
                  <AlertCircle className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                  <h3 className="mt-4 text-[18px] font-bold text-[#082036] dark:text-white">{symptom.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                    {symptom.detail}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold text-[#0369a1] group-hover:underline dark:text-[#22d3ee]">
                    Book {symptom.serviceLabel}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How It Works */}
      <section className="surface-subtle border-t border-b border-[#d6e6ed] py-20 sm:py-24 dark:border-[#1a3b59]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">How It Works</p>
            <h2 className="mt-2.5 text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#082036] dark:text-white">
              Four calm steps from booking to clean output.
            </h2>
          </RevealSection>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((item, idx) => (
              <RevealSection
                key={item.step}
                delay={idx * 0.05}
                className="flex flex-col rounded-2xl border border-[#d6e6ed] bg-white p-6 dark:border-[#1a3b59] dark:bg-[#0d2740]"
              >
                <span className="tabular-nums text-xs font-semibold text-[#0891b2] dark:text-[#22d3ee]">
                  Step {item.step}
                </span>
                <h3 className="mt-3 text-[18px] font-bold tracking-[-0.015em] text-[#082036] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">{item.desc}</p>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Auro */}
      <WhyChooseUs />

      {/* 6. Illustrated Explanation of RO Components */}
      <RoComponentsDiagram />

      {/* 7. When to Call for Professional Service */}
      <section className="surface-canvas py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <RevealSection className="lg:col-span-5">
              <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Safety &amp; Timely Care</p>
              <h2 className="mt-2.5 text-[clamp(1.8rem,3vw,2.4rem)] font-bold tracking-[-0.025em] text-[#082036] dark:text-white">
                When to call a technician for your purifier.
              </h2>
              <p className="mt-4 max-w-[46ch] text-[15.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                Checking the wall inlet valve and power socket is safe to do yourself. For pressurized housings,
                internal tubing, or electrical faults, book an inspection before damage spreads.
              </p>
            </RevealSection>
            <RevealSection delay={0.06} className="lg:col-span-7">
              <ul className="divide-y divide-[#d6e6ed] border-t border-b border-[#d6e6ed] dark:divide-[#1a3b59] dark:border-[#1a3b59]">
                {whenToCall.map((point) => (
                  <li key={point} className="flex items-start gap-3.5 py-4 text-[15.5px] text-[#082036] dark:text-[#e1f0f7]">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0d9488] dark:text-[#2dd4bf]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 8. Genuine Customer Reviews (only when supplied) */}
      <TestimonialSection />

      {/* 9. FAQs */}
      <section className="surface-canvas py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <RevealSection className="mb-10">
            <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Frequently Asked Questions</p>
            <h2 className="mt-2.5 text-[clamp(1.8rem,3vw,2.4rem)] font-bold tracking-[-0.025em] text-[#082036] dark:text-white">
              Clear answers before you book.
            </h2>
          </RevealSection>
          <FAQAccordion items={siteConfig.faqs} />
          <div className="mt-8 text-sm font-semibold">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-[#0369a1] hover:underline dark:text-[#22d3ee]"
            >
              Read our RO troubleshooting &amp; maintenance guides
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Actual Service Area Information */}
      <section className="surface-subtle border-t border-[#d6e6ed] py-20 sm:py-24 dark:border-[#1a3b59]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <RevealSection className="lg:col-span-5">
              <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Service Coverage</p>
              <h2 className="mt-2.5 text-[clamp(1.85rem,3vw,2.45rem)] font-bold tracking-[-0.025em] text-[#082036] dark:text-white">
                Check actual locations covered.
              </h2>
              <p className="mt-4 max-w-[46ch] text-[15.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                Replace the template zones in <code className="text-[13.5px]">siteConfig.ts</code> with your real
                cities, localities, and pin codes. We never invent local office addresses.
              </p>
              <Link
                to="/service-areas"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0369a1] hover:underline dark:text-[#22d3ee]"
              >
                View service area details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </RevealSection>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {siteConfig.serviceAreas.map((area, idx) => (
                <RevealSection key={area.slug} delay={idx * 0.05}>
                  <Link
                    to={`/service-areas/${area.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-[#d6e6ed] bg-white p-5 transition-colors hover:border-[#89c4d6] dark:border-[#1a3b59] dark:bg-[#0d2740]"
                  >
                    <MapPin className="h-4 w-4 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                    <h3 className="mt-3 text-[16px] font-bold text-[#082036] dark:text-white">{area.locality}</h3>
                    <p className="mt-1 text-xs text-[#5a748a] dark:text-[#84a4bc]">
                      {area.city} · <span className="tabular-nums">{area.pinCodes.join(', ')}</span>
                    </p>
                    <span className="mt-auto pt-4 text-xs font-semibold text-[#0369a1] group-hover:underline dark:text-[#22d3ee]">
                      Open zone page
                    </span>
                  </Link>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
