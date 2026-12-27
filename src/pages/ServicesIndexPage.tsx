import {BookingCTA} from '../components/BookingCTA';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {RevealSection} from '../components/MotionPrimitives';
import {buildBreadcrumbSchema, SeoHead} from '../components/SeoHead';
import {ServiceGrid} from '../components/ServiceGrid';

export function ServicesIndexPage() {
  return (
    <>
      <SeoHead
        title="Water Purifier Services | RO Repair, Filters & Installation"
        description="Explore all eight water purifier services from Auro: RO repair, servicing, filter replacement, membrane checks, installation, leakage and pump repair."
        path="/services"
        schemas={[
          buildBreadcrumbSchema([
            {name: 'Home', path: '/'},
            {name: 'Services', path: '/services'},
          ]),
        ]}
      />

      <section className="surface-canvas pt-10 pb-10 sm:pt-14 sm:pb-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Services'}]} />
          <RevealSection className="max-w-3xl">
            <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Services</p>
            <h1 className="mt-3 text-[clamp(2.15rem,4vw,3.3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#082036] dark:text-white">
              Dedicated care for every RO, UV &amp; UF water purifier need.
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
              Select any service below to view common symptoms, possible causes, inspection steps, and direct booking
              options tailored to your purifier type.
            </p>
          </RevealSection>
        </div>
      </section>

      <ServiceGrid showAll />
      <BookingCTA />
    </>
  );
}
