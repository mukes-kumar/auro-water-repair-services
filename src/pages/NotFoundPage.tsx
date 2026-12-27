import {ArrowLeft} from 'lucide-react';
import {Link} from 'react-router-dom';
import {SeoHead} from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The page you requested could not be found on Auro Water Purifier Services."
        path="/404"
        noindex
      />
      <section className="surface-canvas flex min-h-[65vh] items-center py-20">
        <div className="mx-auto max-w-xl px-5 text-center sm:px-8">
          <p className="tabular-nums text-sm font-semibold text-[#0891b2] dark:text-[#22d3ee]">404</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-[#082036] dark:text-white">
            We couldn&apos;t find that page.
          </h1>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
            The link may have moved or been updated. Explore our water purifier repair, servicing, and filter
            replacement pages below.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#082036] px-5 text-sm font-semibold text-white dark:bg-[#22d3ee] dark:text-[#051320]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-[46px] items-center rounded-lg border border-[#c6dce6] px-5 text-sm font-semibold text-[#082036] dark:border-[#1f4566] dark:text-white"
            >
              All Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
