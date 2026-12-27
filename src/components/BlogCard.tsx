import {ArrowRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {formatBlogDate, type BlogArticle} from '../data/blogPosts';
import {SafeImage} from './SafeImage';

export function BlogCard({
  article,
  headingLevel = 'h3',
}: {
  article: BlogArticle;
  headingLevel?: 'h2' | 'h3';
}) {
  const Heading = headingLevel;

  return (
    <Link
      to={`/blog/${article.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#d6e6ed] bg-white transition-colors hover:border-[#89b9cc] dark:border-[#1a3b59] dark:bg-[#0d2740] dark:hover:border-[#2a5c80]"
    >
      <div className="aspect-[4/3] overflow-hidden bg-[#def2f7] dark:bg-[#091d30]">
        <SafeImage
          src={article.imageSrc}
          alt={article.imageAlt}
          width={800}
          height={600}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          containerClassName="h-full w-full"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5a748a] dark:text-[#84a4bc]">
          <span className="font-semibold text-[#0891b2] dark:text-[#22d3ee]">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{formatBlogDate(article.publishedAt)}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>
        <Heading className="mt-3 text-[19px] font-bold leading-snug tracking-[-0.015em] text-[#082036] transition-colors group-hover:text-[#0369a1] dark:text-white dark:group-hover:text-[#22d3ee]">
          {article.title}
        </Heading>
        <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">{article.excerpt}</p>
        <div className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-[#082036] dark:text-white">
          Read article
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}
