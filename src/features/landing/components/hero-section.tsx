import { ArrowRight, CheckCircle2, ShieldCheck, Terminal } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { TactileButton } from '@/shared/ui/tactile-button';
import { HeroInstallTabs } from './hero-install-tabs';

export async function HeroSection({ locale }: { readonly locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: 'hero' });

  return (
    <section className="relative overflow-hidden border-b border-border taaruu-hero-glow">
      <div className="pointer-events-none absolute inset-0 taaruu-grid-bg opacity-55" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
        <div className="space-y-7 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1 text-xs font-medium text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{t('eyebrow')}</span>
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl">
            {t('title')}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {t('subtitle')}
          </p>

          <HeroInstallTabs />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link href="/docs/getting-started">
              <TactileButton variant="primary" size="lg">
                <span>{t('primaryCta')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TactileButton>
            </Link>
            <Link href="/playground">
              <TactileButton variant="secondary" size="lg">
                <span>{t('secondaryCta')}</span>
              </TactileButton>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-border bg-secondary/50 px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>taaruu doctor .</span>
              </div>
              <span className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] text-accent tabular-nums">
                100/100 · A
              </span>
            </div>

            <div className="space-y-4 p-5 font-mono text-xs leading-relaxed">
              <div className="space-y-1 text-muted-foreground">
                <p className="text-foreground">$ taaruu detect .</p>
                <p>Framework: nextjs | Styling: tailwind, shadcn</p>
                <p>Libraries: @tanstack/react-query, zustand, zod, lucide-react</p>
              </div>

              <div className="space-y-2 rounded-xl border border-border bg-background/70 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Score: 100/100 (Grade A)</span>
                  <span className="text-accent">0 issues</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div className="h-full w-full rounded-full bg-accent" />
                </div>
              </div>

              <ul className="space-y-1.5 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>strict + noUncheckedIndexedAccess verified</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>HttpOnly single-flight /auth/refresh wired</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>Zero any · Zero raw emojis · GPU-only motion</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
