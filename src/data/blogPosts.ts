import {
  BLOG_CATALOG,
  type BlogArticle,
  type BlogAuthor,
  type BlogCategory,
  type BlogFaq,
  type BlogSection,
} from './blogCatalog';

export {BLOG_CATALOG};
export type {BlogArticle, BlogAuthor, BlogCategory, BlogFaq, BlogSection};

export const DEFAULT_BLOG_POSTS: BlogArticle[] = BLOG_CATALOG;

const STORAGE_KEY = 'auro-purifier-custom-articles-v1';

export function loadBlogPosts(): BlogArticle[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return BLOG_CATALOG;
    const custom = JSON.parse(raw) as BlogArticle[];
    if (!Array.isArray(custom)) return BLOG_CATALOG;
    const customSlugs = new Set(custom.map((item) => item.slug));
    const defaults = BLOG_CATALOG.filter((item) => !customSlugs.has(item.slug));
    return [...custom, ...defaults].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  } catch {
    return BLOG_CATALOG;
  }
}

export function saveCustomBlogPost(article: BlogArticle): BlogArticle[] {
  const existingRaw = (() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as BlogArticle[]) : [];
    } catch {
      return [];
    }
  })();
  const filtered = existingRaw.filter((item) => item.slug !== article.slug);
  const updated = [{...article, isCustom: true}, ...filtered];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage quota errors
  }
  return loadBlogPosts();
}

export function deleteCustomBlogPost(slug: string): BlogArticle[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const existing = raw ? (JSON.parse(raw) as BlogArticle[]) : [];
    const updated = existing.filter((item) => item.slug !== slug);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return loadBlogPosts();
}

export function resetCustomBlogPosts(): BlogArticle[] {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return BLOG_CATALOG;
}

export function formatBlogDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatCatalogSnippet(article: BlogArticle): string {
  const clean: Omit<BlogArticle, 'isCustom'> = {
    slug: article.slug,
    title: article.title,
    seoTitle: article.seoTitle,
    seoDescription: article.seoDescription,
    excerpt: article.excerpt,
    category: article.category,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt || article.publishedAt,
    readTime: article.readTime,
    ...(article.author?.name ? {author: article.author} : {}),
    imageSrc: article.imageSrc,
    imageAlt: article.imageAlt,
    relatedServicePath: article.relatedServicePath,
    relatedServiceLabel: article.relatedServiceLabel,
    bookingPreset: article.bookingPreset,
    sections: article.sections,
    faqs: article.faqs,
  };
  return JSON.stringify(clean, null, 2);
}
