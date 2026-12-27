import {Check, Copy, Plus, RotateCcw, Search, Trash2, X} from 'lucide-react';
import {useMemo, useState, type FormEvent} from 'react';
import {BlogCard} from '../components/BlogCard';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {RevealSection} from '../components/MotionPrimitives';
import {buildBreadcrumbSchema, SeoHead} from '../components/SeoHead';
import {siteConfig} from '../config/siteConfig';
import {
  deleteCustomBlogPost,
  formatCatalogSnippet,
  loadBlogPosts,
  resetCustomBlogPosts,
  saveCustomBlogPost,
  type BlogArticle,
  type BlogCategory,
} from '../data/blogPosts';
import {siteImages} from '../data/images';

const CATEGORIES: ('All' | BlogCategory)[] = [
  'All',
  'Troubleshooting',
  'Filters & Parts',
  'Maintenance',
  'Safety & Repairs',
  'Installation',
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function BlogPage() {
  const [articles, setArticles] = useState<BlogArticle[]>(() => loadBlogPosts());
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | BlogCategory>('All');
  const [editorOpen, setEditorOpen] = useState(false);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const [draftTitle, setDraftTitle] = useState('');
  const [draftCategory, setDraftCategory] = useState<BlogCategory>('Troubleshooting');
  const [draftAuthor, setDraftAuthor] = useState('');
  const [draftServiceId, setDraftServiceId] = useState('ro-repair');
  const [draftExcerpt, setDraftExcerpt] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [draftError, setDraftError] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory = category === 'All' || article.category === category;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [articles, category, search]);

  const handleSaveArticle = (e: FormEvent) => {
    e.preventDefault();
    setDraftError('');
    if (draftTitle.trim().length < 5) {
      setDraftError('Please enter a descriptive article title (at least 5 characters).');
      return;
    }
    if (draftExcerpt.trim().length < 15 || draftBody.trim().length < 30) {
      setDraftError('Please add both a short summary (15+ chars) and main article content (30+ chars).');
      return;
    }

    const matchedService =
      siteConfig.services.find((svc) => svc.id === draftServiceId) || siteConfig.services[0];
    const today = new Date().toISOString().split('T')[0];
    const slug = slugify(draftTitle) || `guide-${Date.now()}`;
    const paragraphs = draftBody
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    const newArticle: BlogArticle = {
      slug,
      title: draftTitle.trim(),
      seoTitle: draftTitle.trim().slice(0, 60),
      seoDescription: draftExcerpt.trim().slice(0, 158),
      excerpt: draftExcerpt.trim(),
      category: draftCategory,
      publishedAt: today,
      updatedAt: today,
      readTime: `${Math.max(2, Math.ceil(draftBody.split(/\s+/).length / 180))} min read`,
      ...(draftAuthor.trim() ? {author: {name: draftAuthor.trim()}} : {}),
      imageSrc: siteImages[matchedService.imageKey].src,
      imageAlt: draftTitle.trim(),
      relatedServicePath: matchedService.slug,
      relatedServiceLabel: matchedService.title,
      bookingPreset: matchedService.bookingLabel,
      sections: [{heading: 'Key guidance', paragraphs}],
      faqs: [],
      isCustom: true,
    };

    setArticles(saveCustomBlogPost(newArticle));
    setDraftTitle('');
    setDraftAuthor('');
    setDraftExcerpt('');
    setDraftBody('');
    setEditorOpen(false);
  };

  const handleCopySnippet = async (article: BlogArticle) => {
    try {
      await navigator.clipboard.writeText(formatCatalogSnippet(article));
      setCopiedSlug(article.slug);
      setTimeout(() => setCopiedSlug(null), 2200);
    } catch {
      // Clipboard API unavailable in some restricted frames
    }
  };

  const hasCustom = articles.some((a) => a.isCustom);

  return (
    <>
      <SeoHead
        title="Water Purifier Guides & RO Troubleshooting Blog | Auro"
        description="Original water purifier guides covering slow RO water flow, filter stages, leakage checks, continuous draining and kitchen installation planning."
        path="/blog"
        ogImage={siteImages.roFilters.src}
        ogImageAlt={siteImages.roFilters.alt}
        schemas={[
          buildBreadcrumbSchema([
            {name: 'Home', path: '/'},
            {name: 'Blog', path: '/blog'},
          ]),
        ]}
      />

      <section className="surface-canvas pt-10 pb-20 sm:pt-14 sm:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Blog'}]} />

          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <RevealSection className="max-w-2xl">
              <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Water Purifier Guides</p>
              <h1 className="mt-3 text-[clamp(2.15rem,4vw,3.2rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#082036] dark:text-white">
                Clear RO troubleshooting &amp; maintenance guides.
              </h1>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                Practical, safety-conscious answers covering common RO water purifier faults, filter compatibility,
                routine upkeep, and when to call a technician.
              </p>
            </RevealSection>

            <div className="flex flex-wrap items-center gap-2.5">
              {hasCustom && (
                <button
                  type="button"
                  onClick={() => setArticles(resetCustomBlogPosts())}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#c6dce6] px-3.5 text-xs font-semibold text-[#3f586e] hover:bg-[#f2f8fa] dark:border-[#1f4566] dark:text-[#b0c8d9]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset Drafts
                </button>
              )}
              <button
                type="button"
                onClick={() => setEditorOpen(true)}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#082036] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0f3658] dark:bg-[#22d3ee] dark:text-[#051320]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Article Draft
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5a748a]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search guides (e.g. leak, noise, membrane, filter)..."
                aria-label="Search blog articles"
                className="w-full rounded-lg border border-[#c6dce6] bg-white py-2.5 pr-4 pl-10 text-sm text-[#082036] placeholder:text-[#7c97aa] focus:border-[#0891b2] focus:outline-none dark:border-[#1f4566] dark:bg-[#0d2740] dark:text-white dark:placeholder:text-[#587996]"
              />
            </div>

            <div
              className="flex flex-wrap items-center gap-1 rounded-xl bg-[#f2f8fa] p-1 dark:bg-[#0d2740]"
              role="tablist"
              aria-label="Filter by category"
            >
              {CATEGORIES.map((item) => {
                const active = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(item)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-white text-[#082036] shadow-xs dark:bg-[#051320] dark:text-white'
                        : 'text-[#3f586e] hover:text-[#082036] dark:text-[#b0c8d9] dark:hover:text-white'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-14 rounded-2xl border border-[#d6e6ed] bg-[#f2f8fa] p-12 text-center dark:border-[#1a3b59] dark:bg-[#0d2740]">
              <p className="text-base font-semibold text-[#082036] dark:text-white">No guides match your search.</p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategory('All');
                }}
                className="mt-4 text-sm font-semibold text-[#0369a1] hover:underline dark:text-[#22d3ee]"
              >
                Clear search and filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((article) => (
                <div key={article.slug} className="relative flex flex-col">
                  <BlogCard article={article} headingLevel="h2" />
                  {article.isCustom && (
                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopySnippet(article)}
                        aria-label={`Copy JSON entry for ${article.title}`}
                        title="Copy entry for src/data/blogCatalog.ts"
                        className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#051320]/85 px-2.5 text-[11px] font-semibold text-white hover:bg-[#0891b2]"
                      >
                        {copiedSlug === article.slug ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            Export
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setArticles(deleteCustomBlogPost(article.slug))}
                        aria-label={`Delete custom article ${article.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#051320]/85 text-white hover:bg-rose-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {editorOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#051320]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Add blog article draft"
        >
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#d6e6ed] bg-white p-6 shadow-2xl sm:p-8 dark:border-[#1a3b59] dark:bg-[#0d2740]">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-[#082036] dark:text-white">Create a Local Guide Draft</h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Close article editor"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d6e6ed] text-[#082036] dark:border-[#1f4566] dark:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1.5 text-xs text-[#5a748a] dark:text-[#84a4bc]">
              Drafts preview locally in your browser. Click <strong>Export</strong> on a saved card and paste it into{' '}
              <code>BLOG_CATALOG</code> inside <code>src/data/blogCatalog.ts</code> — routes, metadata, JSON-LD, and{' '}
              <code>/sitemap.xml</code> update automatically.
            </p>

            <form onSubmit={handleSaveArticle} className="mt-6 space-y-4">
              <div>
                <label htmlFor="draft-title" className="mb-1.5 block text-sm font-semibold text-[#082036] dark:text-white">
                  Title *
                </label>
                <input
                  id="draft-title"
                  type="text"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  className="w-full rounded-lg border border-[#c6dce6] bg-white px-3.5 py-2.5 text-sm text-[#082036] dark:border-[#1f4566] dark:bg-[#051320] dark:text-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="draft-category" className="mb-1.5 block text-sm font-semibold text-[#082036] dark:text-white">
                    Category
                  </label>
                  <select
                    id="draft-category"
                    value={draftCategory}
                    onChange={(e) => setDraftCategory(e.target.value as BlogCategory)}
                    className="w-full rounded-lg border border-[#c6dce6] bg-white px-3.5 py-2.5 text-sm text-[#082036] dark:border-[#1f4566] dark:bg-[#051320] dark:text-white"
                  >
                    <option value="Troubleshooting">Troubleshooting</option>
                    <option value="Filters & Parts">Filters &amp; Parts</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Safety & Repairs">Safety &amp; Repairs</option>
                    <option value="Installation">Installation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="draft-service" className="mb-1.5 block text-sm font-semibold text-[#082036] dark:text-white">
                    Related Service
                  </label>
                  <select
                    id="draft-service"
                    value={draftServiceId}
                    onChange={(e) => setDraftServiceId(e.target.value)}
                    className="w-full rounded-lg border border-[#c6dce6] bg-white px-3.5 py-2.5 text-sm text-[#082036] dark:border-[#1f4566] dark:bg-[#051320] dark:text-white"
                  >
                    {siteConfig.services.map((svc) => (
                      <option key={svc.id} value={svc.id}>
                        {svc.shortTitle}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="draft-author" className="mb-1.5 block text-sm font-semibold text-[#082036] dark:text-white">
                  Author name (optional — leave blank to credit business)
                </label>
                <input
                  id="draft-author"
                  type="text"
                  value={draftAuthor}
                  onChange={(e) => setDraftAuthor(e.target.value)}
                  className="w-full rounded-lg border border-[#c6dce6] bg-white px-3.5 py-2.5 text-sm text-[#082036] dark:border-[#1f4566] dark:bg-[#051320] dark:text-white"
                />
              </div>

              <div>
                <label htmlFor="draft-excerpt" className="mb-1.5 block text-sm font-semibold text-[#082036] dark:text-white">
                  Short excerpt / meta description *
                </label>
                <input
                  id="draft-excerpt"
                  type="text"
                  value={draftExcerpt}
                  onChange={(e) => setDraftExcerpt(e.target.value)}
                  className="w-full rounded-lg border border-[#c6dce6] bg-white px-3.5 py-2.5 text-sm text-[#082036] dark:border-[#1f4566] dark:bg-[#051320] dark:text-white"
                />
              </div>

              <div>
                <label htmlFor="draft-body" className="mb-1.5 block text-sm font-semibold text-[#082036] dark:text-white">
                  Article content * (separate paragraphs with a blank line)
                </label>
                <textarea
                  id="draft-body"
                  rows={6}
                  value={draftBody}
                  onChange={(e) => setDraftBody(e.target.value)}
                  className="w-full rounded-lg border border-[#c6dce6] bg-white px-3.5 py-2.5 text-sm text-[#082036] dark:border-[#1f4566] dark:bg-[#051320] dark:text-white"
                />
              </div>

              {draftError && <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{draftError}</p>}

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="rounded-lg border border-[#c6dce6] px-4 py-2 text-sm font-semibold text-[#082036] dark:border-[#1f4566] dark:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#082036] px-5 py-2 text-sm font-semibold text-white dark:bg-[#22d3ee] dark:text-[#051320]"
                >
                  Save Draft
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
