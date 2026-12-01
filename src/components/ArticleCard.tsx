import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/articles';

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card overflow-hidden transition hover:border-brand/50">
      <Link href={`/blog/${article.slug}`} className="block">
        <Image src={article.image} alt={article.title} width={960} height={540} loading="lazy" className="h-44 w-full object-cover" />
      </Link>
      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-dark">{article.keyword || 'IPTV'}</p>
        <h3 className="mt-1 text-base leading-snug text-slate-900">
          <Link href={`/blog/${article.slug}`} className="hover:text-brand-dark">{article.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-500">{article.metaDescription}</p>
        <Link href={`/blog/${article.slug}`} className="mt-3 inline-block text-sm font-bold text-brand-dark">
          Read the guide →
        </Link>
      </div>
    </article>
  );
}
