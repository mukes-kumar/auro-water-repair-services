import {ArrowRight, MessageCircle, Phone} from 'lucide-react';
import {Link} from 'react-router-dom';
import {siteConfig} from '../config/siteConfig';
import {buildTelUrl, buildWhatsAppUrl} from '../utils/links';
import {RevealSection} from './MotionPrimitives';

export function BookingCTA({
  title = 'Need Reliable Water Purifier Care? Book a Visit.',
  description = 'Share your purifier type, brand/model if known, and locality. We diagnose the fault clearly before recommending any repair or filter replacement.',
  servicePreset,
}: {
  title?: string;
  description?: string;
  servicePreset?: string;
}) {
  const bookingPath = servicePreset ? `/book-service?service=${encodeURIComponent(servicePreset)}` : '/book-service';
  const whatsAppUrl = buildWhatsAppUrl(
    servicePreset
      ? `Hello ${siteConfig.brandName}, I would like to book ${servicePreset}.`
      : `Hello ${siteConfig.brandName}, I would like to book a water purifier service.`
  );

  return (
    <section className="surface-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection className="overflow-hidden rounded-3xl bg-[#082036] px-7 py-12 text-white sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between lg:gap-12 dark:border dark:border-[#1a3b59] dark:bg-[#0d2740]">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(1.75rem,3vw,2.55rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
              {title}
            </h2>
            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#b0c8d9]">{description}</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-0 lg:shrink-0">
            <Link
              to={bookingPath}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#22d3ee] px-6 text-sm font-semibold text-[#051320] transition-colors hover:bg-[#67e8f9] whitespace-nowrap"
            >
              Book a Service
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#2a5478] px-5 text-sm font-semibold text-white transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href={buildTelUrl()}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold text-[#b0c8d9] transition-colors hover:text-white whitespace-nowrap"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call
            </a>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
