import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { InteractiveDoctorDemo, UiCraftShowcase } from '@/features/landing';
import { routing } from '@/i18n/routing';
import { SectionHeading } from '@/shared/ui/section-heading';

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ readonly locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'playgroundPage' });
  return {
    title: `${t('title')} — Taaruu`,
    description: t('subtitle'),
  };
}

export default async function PlaygroundPage({
  params,
}: {
  readonly params: Promise<{ readonly locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'playgroundPage' });

  return (
    <main>
      <div className="border-b border-border bg-card/30">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />
        </div>
      </div>
      <InteractiveDoctorDemo locale={locale} />
      <div className="border-t border-border">
        <UiCraftShowcase />
      </div>
    </main>
  );
}
