import {AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2} from 'lucide-react';
import {Link, useParams} from 'react-router-dom';
import {BlogCard} from '../components/BlogCard';
import {BookingCTA} from '../components/BookingCTA';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {FAQAccordion} from '../components/FAQAccordion';
import {SafeImage} from '../components/SafeImage';
import {buildBreadcrumbSchema, SeoHead} from '../components/SeoHead';
import {siteConfig} from '../config/siteConfig';
import {formatBlogDate, loadBlogPosts} from '../data/blogPosts';
import {NotFoundPage} from './NotFoundPage';

export function BlogDetailPage() {
  const {slug} = useParams();
  const allPosts = loadBlogPosts();
  const article = allPosts.find((item) => item.slug === slug);

  if (!article) {
    return <NotFoundPage />;
  }

  // Prioritize related articles in the same category before filling with recent guides
  const sameCategory = allPosts.filter((item) => item.slug !== article.slug && item.category === article.category);
  const otherPosts = allPosts.filter((item) => item.slug !== article.slug && item.category !== article.category);
  const related = [...sameCategory, ...otherPosts].slice(0, 3);

  const baseOrigin = siteConfig.isDomainConfigured
    ? siteConfig.productionDomain.replace(/\/+$/, '')
    : typeof window !== 'undefined'
      ? window.location.origin
      : siteConfig.productionDomain;
  const articleUrl = `${baseOrigin}/blog/${article.slug}`;
  const articleImageUrl = article.imageSrc.startsWith('http')
    ? article.imageSrc
    : `${baseOrigin}${article.imageSrc}`;

  const schemas: Record<string, unknown>[] = [
    buildBreadcrumbSchema([
      {name: 'Home', path: '/'},
      {name: 'Blog', path: '/blog'},
      {name: article.title, path: `/blog/${article.slug}`},
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.seoDescription || article.excerpt,
      image: articleImageUrl,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt || article.publishedAt,
      mainEntityOfPage: articleUrl,
      author: article.author?.name
        ? {'@type': 'Person', name: article.author.name}
        : {'@type': 'Organization', name: siteConfig.brandName},
      publisher: {'@type': 'Organization', name: siteConfig.brandName},
    },
  ];

  if (article.faqs && article.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return (
    <>
      <SeoHead
        title={article.seoTitle || article.title}
        description={article.seoDescription || article.excerpt}
        path={`/blog/${article.slug}`}
        ogType="article"
        ogImage={article.imageSrc}
        ogImageAlt={article.imageAlt}
        noindex={Boolean(article.isCustom)}
        schemas={schemas}
      />

      <article className="surface-canvas pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <Breadcrumbs
            items={[
              {label: 'Home', to: '/'},
              {label: 'Blog', to: '/blog'},
              {label: article.title},
            ]}
          />

          <header>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5a748a] dark:text-[#84a4bc]">
              <span className="font-semibold text-[#0891b2] dark:text-[#22d3ee]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedAt} className="tabular-nums">
                {formatBlogDate(article.publishedAt)}
              </time>
              {article.updatedAt && article.updatedAt !== article.publishedAt && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Updated{' '}
                    <time dateTime={article.updatedAt} className="tabular-nums">
                      {formatBlogDate(article.updatedAt)}
                    </time>
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="mt-4 text-[clamp(2rem,3.8vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#082036] dark:text-white">
              {article.title}
            </h1>
            <p className="mt-4 text-[17.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">{article.excerpt}</p>

            <p className="mt-4 text-xs text-[#5a748a] dark:text-[#84a4bc]">
              Published by{' '}
              <span className="font-semibold text-[#082036] dark:text-[#e1f0f7]">
                {article.author?.name ? article.author.name : siteConfig.brandName}
              </span>
              {article.author?.role ? ` · ${article.author.role}` : ''}
            </p>
          </header>

          <div className="mt-9 aspect-[16/9] overflow-hidden rounded-2xl border border-[#d6e6ed] bg-[#def2f7] dark:border-[#1a3b59] dark:bg-[#0d2740]">
            <SafeImage
              src={article.imageSrc}
              alt={article.imageAlt}
              width={1280}
              height={720}
              priority
              className="h-full w-full object-cover"
              containerClassName="h-full w-full"
            />
          </div>

          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#082036] dark:text-white">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-[16px] leading-[1.72] text-[#3f586e] dark:text-[#b0c8d9]">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-5 space-y-3 text-[15.5px] leading-relaxed text-[#082036] dark:text-[#e1f0f7]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[#0891b2] dark:text-[#22d3ee]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.safetyNote && (
                  <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#bfe5ee] bg-[#f0f9fb] p-4 text-sm leading-relaxed text-[#082036] dark:border-[#1f4566] dark:bg-[#091d30] dark:text-[#b0c8d9]">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0891b2] dark:text-[#22d3ee]"
                      aria-hidden="true"
                    />
                    <span>{section.safetyNote}</span>
                  </div>
                )}
              </section>
            ))}
          </div>

          {article.faqs && article.faqs.length > 0 && (
            <section className="mt-12 border-t border-[#d6e6ed] pt-10 dark:border-[#1a3b59]">
              <h2 className="mb-6 text-2xl font-bold tracking-[-0.02em] text-[#082036] dark:text-white">
                Frequently asked questions
              </h2>
              <FAQAccordion items={article.faqs} />
            </section>
          )}

          {/* Subtle, non-pushy related service & booking block */}
          <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-[#d6e6ed] bg-[#f2f8fa] p-6 sm:flex-row sm:items-center sm:justify-between dark:border-[#1a3b59] dark:bg-[#0d2740]">
            <div>
              <p className="text-xs font-semibold text-[#0891b2] dark:text-[#22d3ee]">Need an inspection?</p>
              <p className="mt-1 text-lg font-bold text-[#082036] dark:text-white">{article.relatedServiceLabel}</p>
              <p className="mt-1 text-xs text-[#5a748a] dark:text-[#84a4bc]">
                Findings and any part requirements are explained before work starts.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to={article.relatedServicePath}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#c6dce6] bg-white px-4 text-sm font-semibold text-[#082036] transition-colors hover:bg-[#eaf4f7] dark:border-[#1f4566] dark:bg-[#091d30] dark:text-white dark:hover:bg-[#143554]"
              >
                Read service details
              </Link>
              <Link
                to={`/book-service?service=${encodeURIComponent(article.bookingPreset || article.relatedServiceLabel)}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#082036] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f3658] dark:bg-[#22d3ee] dark:text-[#051320] dark:hover:bg-[#67e8f9]"
              >
                Request Service
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-10">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369a1] hover:underline dark:text-[#22d3ee]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all guides
            </Link>
          </div>
        </div>
      </article>

      <section className="surface-subtle border-t border-[#d6e6ed] py-16 sm:py-20 dark:border-[#1a3b59]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#082036] dark:text-white">Related guides</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((post) => (
              <BlogCard key={post.slug} article={post} />
            ))}
          </div>
        </div>
      </section>

      <BookingCTA servicePreset={article.bookingPreset || article.relatedServiceLabel} />
    </>
  );
}
