import {Link} from 'react-router-dom';
import {siteConfig} from '../config/siteConfig';
import {CountUpStat, RevealSection} from './MotionPrimitives';

export function TestimonialSection() {
  const hasTestimonials = siteConfig.testimonials.length > 0;
  const hasStats = siteConfig.verifiedStats.length > 0;

  return (
    <section className="surface-subtle border-t border-b border-[#d6e6ed] py-20 sm:py-24 dark:border-[#1a3b59]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {hasStats && (
          <RevealSection className="mb-14 grid gap-8 border-b border-[#d6e6ed] pb-12 sm:grid-cols-2 lg:grid-cols-4 dark:border-[#1a3b59]">
            {siteConfig.verifiedStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-[Manrope] text-3xl font-extrabold tracking-tight text-[#082036] dark:text-white">
                  <CountUpStat value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#082036] dark:text-[#f2f9fc]">{stat.label}</p>
                <p className="mt-1 text-xs text-[#5a748a] dark:text-[#84a4bc]">{stat.context}</p>
              </div>
            ))}
          </RevealSection>
        )}

        {hasTestimonials ? (
          <>
            <RevealSection className="max-w-2xl">
              <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Customer Feedback</p>
              <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.45rem)] font-bold tracking-[-0.025em] text-[#082036] dark:text-white">
                Verified reviews from real service visits.
              </h2>
            </RevealSection>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {siteConfig.testimonials.map((item) => (
                <RevealSection
                  key={item.id}
                  className="flex flex-col rounded-2xl border border-[#d6e6ed] bg-white p-6 dark:border-[#1a3b59] dark:bg-[#0d2740]"
                >
                  <p className="text-[15px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">"{item.quote}"</p>
                  <div className="mt-auto pt-6 text-xs text-[#5a748a] dark:text-[#84a4bc]">
                    <p className="font-semibold text-[#082036] dark:text-white">{item.customerName}</p>
                    <p className="mt-0.5">
                      {item.serviceUsed} · {item.locality} · {item.dateLabel}
                    </p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </>
        ) : (
          <RevealSection className="grid items-center gap-8 rounded-2xl border border-[#d6e6ed] bg-white p-7 sm:p-10 lg:grid-cols-12 dark:border-[#1a3b59] dark:bg-[#0d2740]">
            <div className="lg:col-span-8">
              <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Genuine Customer Reviews</p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#082036] sm:text-[26px] dark:text-white">
                Only authentic reviews will appear here.
              </h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                We do not publish fabricated star ratings, synthetic customer counts, or placeholder testimonials. Add
                real verified reviews in <code className="text-[13px]">src/config/siteConfig.ts</code> once collected.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#c6dce6] px-5 text-sm font-semibold text-[#082036] transition-colors hover:bg-[#f2f8fa] dark:border-[#1f4566] dark:text-white dark:hover:bg-[#143554]"
              >
                Share Feedback
              </Link>
            </div>
          </RevealSection>
        )}
      </div>
    </section>
  );
}
