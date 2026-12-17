import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { DOC_SLUGS, DocsArticleView, DocsSidebar, DocsToc, getDocArticle } from '@/features/docs';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    DOC_SLUGS.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ readonly locale: string; readonly slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const article = getDocArticle(slug);
  if (!article) return {};

  return {
    title: `${article.title[locale]} — Taaruu`,
    description: article.description[locale],
  };
}

export default async function DocArticlePage({
  params,
}: {
  readonly params: Promise<{ readonly locale: string; readonly slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const article = getDocArticle(slug);
  if (!article) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_200px]">
        <DocsSidebar locale={locale} activeSlug={article.slug} />
        <DocsArticleView locale={locale} article={article} />
        <DocsToc locale={locale} sections={article.sections} />
      </div>
    </main>
  );
}
