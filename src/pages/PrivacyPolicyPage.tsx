import {Breadcrumbs} from '../components/Breadcrumbs';
import {buildBreadcrumbSchema, SeoHead} from '../components/SeoHead';
import {siteConfig} from '../config/siteConfig';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Auro Water Purifier Services"
        description="How Auro Water Purifier Services handles booking enquiries, contact details, local theme preferences, optional photo notes and WhatsApp links."
        path="/privacy-policy"
        schemas={[
          buildBreadcrumbSchema([
            {name: 'Home', path: '/'},
            {name: 'Privacy Policy', path: '/privacy-policy'},
          ]),
        ]}
      />

      <section className="surface-canvas pt-10 pb-20 sm:pt-14 sm:pb-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Privacy Policy'}]} />
          <h1 className="text-[clamp(2rem,3.6vw,2.8rem)] font-extrabold tracking-[-0.03em] text-[#082036] dark:text-white">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-[#5a748a] dark:text-[#84a4bc]">Last updated: {siteConfig.legal.lastUpdated}</p>

          <div className="mt-8 space-y-8 text-[15.5px] leading-[1.72] text-[#3f586e] dark:text-[#b0c8d9]">
            <section>
              <h2 className="text-xl font-bold text-[#082036] dark:text-white">1. Information collected</h2>
              <p className="mt-2.5">
                When you submit a booking or contact enquiry, we collect only details needed to respond: name, mobile
                number, optional email address, city or locality, purifier type, optional brand/model, preferred visit
                window, issue description, and any optional photo filename note.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#082036] dark:text-white">2. How information is used</h2>
              <p className="mt-2.5">
                Details are used exclusively to confirm service area coverage, verify filter/part compatibility,
                schedule technician visits, and respond to your enquiry. We do not sell customer data.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#082036] dark:text-white">3. Demo mode &amp; WhatsApp links</h2>
              <p className="mt-2.5">
                When no live booking webhook is configured, form submissions are not saved on this server. Optional
                photo files selected in the booking form are not uploaded here — only their filename is noted so you can
                attach the image directly in WhatsApp under WhatsApp&apos;s own privacy policy.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#082036] dark:text-white">4. Local browser storage</h2>
              <p className="mt-2.5">
                This site stores your chosen Light or Dark theme preference (`auro-theme`) and any optional blog guide
                drafts inside your local browser storage.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#082036] dark:text-white">5. Data requests</h2>
              <p className="mt-2.5">
                To request correction or removal of details previously sent to {siteConfig.brandName}, reach out via
                the verified phone or email listed on our Contact page once configured.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
