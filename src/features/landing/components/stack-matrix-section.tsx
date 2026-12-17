import { ArrowRight, Globe, Layers, Smartphone } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { SectionHeading } from '@/shared/ui/section-heading';
import { TactileButton } from '@/shared/ui/tactile-button';

export async function StackMatrixSection({ locale }: { readonly locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: 'stacks' });

  const stacks = [
    {
      id: 'nextjs',
      icon: Layers,
      profile: 'frontend-nextjs',
      title: 'Next.js App Router',
      summary: t('nextjs.summary'),
      items: ['React Server Components + Suspense', 'server-only DAL & safe-action.ts', 'HttpOnly cookie + CSRF + CSP'],
    },
    {
      id: 'react',
      icon: Globe,
      profile: 'frontend-react',
      title: 'React + Vite SPA',
      summary: t('react.summary'),
      items: ['Feature-Sliced src/features/*', 'TanStack Query Key Factories', 'import.meta.env Zod validation'],
    },
    {
      id: 'expo',
      icon: Smartphone,
      profile: 'frontend-expo',
      title: 'Expo / React Native',
      summary: t('expo.summary'),
      items: ['Expo Router + NativeWind v4', 'MMKV + NetInfo offline sync', 'expo-secure-store + Reanimated'],
    },
  ] as const;

  return (
    <section className="border-t border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {stacks.map((stack) => {
            const Icon = stack.icon;
            return (
              <article key={stack.id} className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-secondary">
                      <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] text-accent">{stack.profile}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{stack.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{stack.summary}</p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
                  {stack.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-8 md:flex-row md:items-center">
          <div className="max-w-xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">{t('ctaEyebrow')}</p>
            <h3 className="text-2xl font-semibold tracking-tight text-foreground">{t('ctaTitle')}</h3>
            <p className="text-sm text-muted-foreground">{t('ctaBody')}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/docs/installation">
              <TactileButton variant="primary" size="lg">
                <span>{t('ctaPrimary')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TactileButton>
            </Link>
            <Link href="/catalog">
              <TactileButton variant="secondary" size="lg">
                <span>{t('ctaSecondary')}</span>
              </TactileButton>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
