import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CatalogExplorer } from '@/features/catalog';
import { routing } from '@/i18n/routing';
import { SectionHeading } from '@/shared/ui/section-heading';

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ readonly locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'catalog' });
  return {
    title: `${t('pageTitle')} — Taaruu`,
    description: t('pageSubtitle'),
  };
}

export default async function CatalogPage({
  params,
}: {
  readonly params: Promise<{ readonly locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'catalog' });

  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-14 sm:px-6">
      <SectionHeading eyebrow={t('pageEyebrow')} title={t('pageTitle')} subtitle={t('pageSubtitle')} />
      <CatalogExplorer locale={locale} />
    </main>
  );
}
