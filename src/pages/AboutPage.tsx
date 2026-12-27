import {CheckCircle2, Droplets, ShieldCheck} from 'lucide-react';
import {BookingCTA} from '../components/BookingCTA';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {RevealSection} from '../components/MotionPrimitives';
import {SafeImage} from '../components/SafeImage';
import {buildBreadcrumbSchema, SeoHead} from '../components/SeoHead';
import {siteConfig} from '../config/siteConfig';
import {siteImages} from '../data/images';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Auro Water Purifier Services | Independent Care"
        description="Learn how Auro Water Purifier Services approaches diagnostic-first RO repairs, compatible parts, transparent estimates and honest customer care."
        path="/about"
        ogImage={siteImages.heroTechnician.src}
        ogImageAlt={siteImages.heroTechnician.alt}
        schemas={[
          buildBreadcrumbSchema([
            {name: 'Home', path: '/'},
            {name: 'About Us', path: '/about'},
          ]),
        ]}
      />

      <section className="surface-canvas pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'About Us'}]} />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <RevealSection className="lg:col-span-6">
              <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">About Auro</p>
              <h1 className="mt-3 text-[clamp(2.15rem,4vw,3.3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#082036] dark:text-white">
                Straightforward water purifier care built on clear diagnosis.
              </h1>
              <p className="mt-6 max-w-[54ch] text-[16px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                {siteConfig.brandName} focuses on practical repair, hygienic filter servicing, safe electrical testing,
                and tidy kitchen installations for RO, UV, and UF water purifiers.
              </p>
              <p className="mt-4 rounded-xl border border-[#d6e6ed] bg-[#f2f8fa] p-4 text-xs leading-relaxed text-[#3f586e] dark:border-[#1a3b59] dark:bg-[#091d30] dark:text-[#b0c8d9]">
                {siteConfig.independentNotice}
              </p>
            </RevealSection>

            <RevealSection delay={0.1} className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-[#d6e6ed] bg-[#def2f7] dark:border-[#1a3b59] dark:bg-[#0d2740]">
                <SafeImage
                  src={siteImages.heroTechnician.src}
                  alt={siteImages.heroTechnician.alt}
                  priority
                  className="h-full w-full object-cover"
                  containerClassName="h-full w-full"
                />
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      <section className="surface-subtle border-t border-b border-[#d6e6ed] py-20 sm:py-24 dark:border-[#1a3b59]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Droplets,
                title: 'Diagnostic-First Repair',
                text: 'We trace flow restrictions, seal wear, and electrical continuity systematically so you do not swap healthy membranes or pumps unnecessarily.',
              },
              {
                icon: ShieldCheck,
                title: 'Compatible Spare Parts',
                text: 'Every purifier model uses specific cartridge sizes and flow ratings. We verify fitment before fitting replacement filters, membranes, or valves.',
              },
              {
                icon: CheckCircle2,
                title: 'Honest Customer Communication',
                text: 'Estimates and recommended options are explained in plain language first, with zero hidden assumptions about manufacturer warranties.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <RevealSection
                  key={item.title}
                  delay={idx * 0.06}
                  className="rounded-2xl border border-[#d6e6ed] bg-white p-7 dark:border-[#1a3b59] dark:bg-[#0d2740]"
                >
                  <Icon className="h-6 w-6 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                  <h2 className="mt-5 text-[20px] font-bold tracking-[-0.015em] text-[#082036] dark:text-white">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">{item.text}</p>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      <section className="surface-canvas py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Team &amp; Technicians</p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.025em] text-[#082036] dark:text-white">
              Add verified team details here.
            </h2>
          </RevealSection>

          {siteConfig.teamMembers.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {siteConfig.teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="rounded-2xl border border-[#d6e6ed] bg-white p-6 dark:border-[#1a3b59] dark:bg-[#0d2740]"
                >
                  <h3 className="text-lg font-bold text-[#082036] dark:text-white">{member.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[#0891b2] dark:text-[#22d3ee]">{member.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                    {member.experienceNote}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <RevealSection className="mt-8 rounded-2xl border border-[#d6e6ed] bg-[#f2f8fa] p-7 sm:p-9 dark:border-[#1a3b59] dark:bg-[#0d2740]">
              <p className="max-w-3xl text-[15px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                No fabricated technician names or credentials are shown. Populate{' '}
                <code className="text-[13px]">teamMembers</code> in <code className="text-[13px]">src/config/siteConfig.ts</code>{' '}
                once you supply your real team details.
              </p>
            </RevealSection>
          )}
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
