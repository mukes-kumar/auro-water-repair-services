import {Breadcrumbs} from '../components/Breadcrumbs';
import {buildBreadcrumbSchema, SeoHead} from '../components/SeoHead';
import {siteConfig} from '../config/siteConfig';

export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions | Auro Water Purifier Services"
        description="Service terms, estimate approval policy, independent service provider disclosure, rescheduling notes and configurable warranty terms."
        path="/terms-and-conditions"
        schemas={[
          buildBreadcrumbSchema([
            {name: 'Home', path: '/'},
            {name: 'Terms & Conditions', path: '/terms-and-conditions'},
          ]),
        ]}
      />

      <section className="surface-canvas pt-10 pb-20 sm:pt-14 sm:pb-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Terms & Conditions'}]} />
          <h1 className="text-[clamp(2rem,3.6vw,2.8rem)] font-extrabold tracking-[-0.03em] text-[#082036] dark:text-white">
            Terms and Conditions
          </h1>
          <p className="mt-2 text-sm text-[#5a748a] dark:text-[#84a4bc]">Last updated: {siteConfig.legal.lastUpdated}</p>

          <div className="mt-8 space-y-8 text-[15.5px] leading-[1.72] text-[#3f586e] dark:text-[#b0c8d9]">
            <section>
              <h2 className="text-xl font-bold text-[#082036] dark:text-white">1. Independent service provider</h2>
              <p className="mt-2.5">{siteConfig.independentNotice}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#082036] dark:text-white">2. Estimates &amp; compatible parts</h2>
              <p className="mt-2.5">
                All repair and filter replacement charges are confirmed after on-site inspection and compatibility
                verification for your specific purifier model. No replacement proceeds without your approval.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#082036] dark:text-white">3. Rescheduling &amp; cancellation</h2>
              <p className="mt-2.5">{siteConfig.legal.cancellationNote}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#082036] dark:text-white">4. Workmanship &amp; part warranty</h2>
              <p className="mt-2.5">{siteConfig.legal.warrantyNote}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#082036] dark:text-white">5. Site readiness &amp; safety</h2>
              <p className="mt-2.5">
                Please ensure safe access to the purifier mounting area, a working cold-water inlet valve, power supply
                for testing, and landlord approval where drilling is required.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
