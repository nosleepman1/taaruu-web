import Image from 'next/image';
import { ArrowRight, Globe, ShieldCheck } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { TactileButton } from '@/shared/ui/tactile-button';

export default async function LocaleHomePage({
  params,
}: {
  readonly params: Promise<{ readonly locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'starter' });
  const tLocale = await getTranslations({ locale, namespace: 'locale' });
  const nextLocale: AppLocale = locale === 'fr' ? 'en' : 'fr';

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-between px-6 py-10">
      <header className="flex items-center justify-between border-b border-border pb-6">
        <div className="flex items-center gap-3">
          <Image
            src="/brand/taaruu-logo.svg"
            alt="Taaruu"
            width={28}
            height={28}
            priority
            className="rounded-md"
          />
          <span className="text-sm font-semibold tracking-tight text-foreground">Taaruu</span>
        </div>

        <Link
          href="/"
          locale={nextLocale}
          aria-label={tLocale('switchLabel')}
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
        >
          <Globe className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span className="uppercase tabular-nums">{nextLocale}</span>
        </Link>
      </header>

      <section className="my-auto py-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-medium text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>{t('doctorBadge')}</span>
        </div>

        <p className="mt-8 font-mono text-xs uppercase tracking-widest text-accent">{t('eyebrow')}</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
          {t('title')}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground">
          {t('subtitle')}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <TactileButton variant="primary" size="lg">
            <span>{t('primaryCta')}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </TactileButton>
          <TactileButton variant="secondary" size="lg">
            <span>{t('secondaryCta')}</span>
          </TactileButton>
        </div>
      </section>

      <footer className="border-t border-border pt-6 text-xs text-muted-foreground">
        <span>taaruu.abdallahdiouf.xyz</span>
      </footer>
    </main>
  );
}
