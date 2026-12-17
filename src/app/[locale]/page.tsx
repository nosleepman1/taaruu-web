import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import {
  HeroSection,
  InteractiveDoctorDemo,
  PillarsBento,
  ProofMetricsStrip,
  StackMatrixSection,
  UiCraftShowcase,
} from '@/features/landing';
import { routing } from '@/i18n/routing';

export default async function LocaleHomePage({
  params,
}: {
  readonly params: Promise<{ readonly locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <main>
      <HeroSection locale={locale} />
      <ProofMetricsStrip locale={locale} />
      <InteractiveDoctorDemo locale={locale} />
      <PillarsBento locale={locale} />
      <UiCraftShowcase />
      <StackMatrixSection locale={locale} />
    </main>
  );
}
