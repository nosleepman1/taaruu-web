import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CommandPalette } from '@/features/command-search';
import { routing } from '@/i18n/routing';
import { AppProviders } from '@/shared/components/app-providers';
import { SiteFooter } from '@/shared/components/site-footer';
import { SiteHeader } from '@/shared/components/site-header';
import '../globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ readonly locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale, namespace: 'meta' });
  const title = t('title');
  const description = t('description');

  return {
    metadataBase: new URL('https://taaruu.abdallahdiouf.xyz'),
    title,
    description,
    alternates: {
      canonical: locale === 'en' ? '/' : `/${locale}`,
      languages: { en: '/', fr: '/fr' },
    },
    openGraph: {
      title,
      description,
      url: 'https://taaruu.abdallahdiouf.xyz',
      siteName: 'Taaruu',
      images: [{ url: '/brand/taaruu-banner.jpg', width: 1200, height: 675, alt: 'Taaruu Suite' }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/brand/taaruu-banner.jpg'],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ readonly locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html lang={locale} className={`dark ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-foreground selection:bg-accent/25 selection:text-foreground">
        <NextIntlClientProvider>
          <AppProviders>
            <SiteHeader locale={locale} />
            <div className="flex-1">{children}</div>
            <SiteFooter locale={locale} />
            <CommandPalette locale={locale} />
          </AppProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
