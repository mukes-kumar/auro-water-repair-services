import {MessageCircle, Phone, ShieldCheck} from 'lucide-react';
import {BookingForm} from '../components/BookingForm';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {RevealSection} from '../components/MotionPrimitives';
import {buildBreadcrumbSchema, SeoHead} from '../components/SeoHead';
import {siteConfig} from '../config/siteConfig';
import {buildTelUrl, buildWhatsAppUrl} from '../utils/links';

export function BookServicePage() {
  const waUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}, I would like to book a water purifier service.`
  );

  return (
    <>
      <SeoHead
        title="Book a Water Purifier Service | RO Repair Enquiry"
        description="Request RO water purifier repair, servicing, filter change, leakage check or installation online. Pre-filled WhatsApp fallback available anytime."
        path="/book-service"
        schemas={[
          buildBreadcrumbSchema([
            {name: 'Home', path: '/'},
            {name: 'Book a Service', path: '/book-service'},
          ]),
        ]}
      />

      <section className="surface-canvas pt-10 pb-20 sm:pt-14 sm:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Book a Service'}]} />

          <div className="grid gap-12 lg:grid-cols-12">
            <RevealSection className="lg:col-span-4">
              <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Service Booking</p>
              <h1 className="mt-3 text-[clamp(2rem,3.6vw,2.9rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#082036] dark:text-white">
                Request your water purifier visit.
              </h1>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                Share your purifier type, brand/model if known, and symptom so the technician can check part
                compatibility before arriving.
              </p>

              <div className="mt-8 space-y-3 border-t border-[#d6e6ed] pt-7 dark:border-[#1a3b59]">
                <a
                  href={buildTelUrl()}
                  className="flex min-h-[48px] items-center gap-3 rounded-xl border border-[#d6e6ed] bg-[#f2f8fa] px-4 text-sm font-semibold text-[#082036] transition-colors hover:border-[#89c4d6] dark:border-[#1a3b59] dark:bg-[#0d2740] dark:text-white"
                >
                  <Phone className="h-4 w-4 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                  <span className="tabular-nums">{siteConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] items-center gap-3 rounded-xl border border-[#d6e6ed] bg-[#f2f8fa] px-4 text-sm font-semibold text-[#082036] transition-colors hover:border-[#0d9488] dark:border-[#1a3b59] dark:bg-[#0d2740] dark:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#0d9488] dark:text-[#2dd4bf]" aria-hidden="true" />
                  Message directly on WhatsApp
                </a>
              </div>

              <div className="mt-8 flex items-start gap-2.5 text-xs leading-relaxed text-[#5a748a] dark:text-[#84a4bc]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                <span>
                  Repairs and filter replacements proceed only after inspection and your approval of the estimate.
                </span>
              </div>
            </RevealSection>

            <RevealSection delay={0.08} className="lg:col-span-8">
              <BookingForm />
            </RevealSection>
          </div>
        </div>
      </section>
    </>
  );
}
