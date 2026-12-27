import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {siteConfig} from '../config/siteConfig';
import {siteImages} from '../data/images';
import {RevealSection} from './MotionPrimitives';
import {SafeImage} from './SafeImage';

export function ServiceGrid({showAll = false}: {showAll?: boolean}) {
  const list = showAll ? siteConfig.services : siteConfig.services.filter((s) => s.popular);

  return (
    <section id="services" className="surface-subtle border-t border-b border-[#d6e6ed] py-20 sm:py-24 dark:border-[#1a3b59]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">
              {showAll ? 'Complete Service Catalogue' : 'Popular RO Services'}
            </p>
            <h2 className="mt-2.5 text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#082036] dark:text-white">
              {showAll
                ? 'Eight focused water purifier services.'
                : 'Practical care for every stage of your purifier.'}
            </h2>
          </div>
          {!showAll && (
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369a1] transition-colors hover:text-[#0891b2] whitespace-nowrap dark:text-[#22d3ee] dark:hover:text-white"
            >
              View all 8 services
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </RevealSection>

        <div className={`mt-12 grid gap-6 ${showAll ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-12'}`}>
          {list.map((service, index) => {
            const media = siteImages[service.imageKey];
            const isWide = !showAll && (index === 0 || index === 3);
            return (
              <RevealSection
                key={service.id}
                delay={index * 0.04}
                className={showAll ? '' : isWide ? 'md:col-span-7' : 'md:col-span-5'}
              >
                <Link
                  to={service.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#d6e6ed] bg-white transition-colors hover:border-[#89c4d6] dark:border-[#1a3b59] dark:bg-[#0d2740] dark:hover:border-[#2a5c84]"
                >
                  <div
                    className={`relative overflow-hidden bg-[#def2f7] dark:bg-[#091d30] ${
                      showAll ? 'aspect-[4/3]' : isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <SafeImage
                      src={media.src}
                      alt={media.alt}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                      containerClassName="h-full w-full"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="tabular-nums text-xs font-medium text-[#5a748a] dark:text-[#84a4bc]">
                          0{index + 1}
                        </span>
                        <h3 className={`mt-1.5 font-bold tracking-[-0.02em] text-[#082036] dark:text-white ${showAll ? 'text-[18px]' : 'text-[21px]'}`}>
                          {service.title}
                        </h3>
                      </div>
                      <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d6e6ed] text-[#082036] transition-colors group-hover:border-[#082036] group-hover:bg-[#082036] group-hover:text-white dark:border-[#234d70] dark:text-white dark:group-hover:border-[#22d3ee] dark:group-hover:bg-[#22d3ee] dark:group-hover:text-[#051320]">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                      {service.shortDescription}
                    </p>
                    <div className="mt-auto pt-5 text-sm font-semibold text-[#0369a1] dark:text-[#22d3ee]">
                      {service.ctaLabel}
                    </div>
                  </div>
                </Link>
              </RevealSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
