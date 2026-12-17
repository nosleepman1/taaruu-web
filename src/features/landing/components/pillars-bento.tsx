import { Layers, Lock, Palette, Zap } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import type { AppLocale } from '@/i18n/routing';
import { SectionHeading } from '@/shared/ui/section-heading';

export async function PillarsBento({ locale }: { readonly locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: 'pillars' });

  const cards = [
    {
      id: 'architecture',
      span: 'lg:col-span-7',
      icon: Layers,
      tag: 'Feature-Sliced + Zod',
      title: t('cards.architecture.title'),
      body: t('cards.architecture.body'),
      code: 'src/features/invoices/\n  schemas/ · api/ · hooks/ · views/ · index.ts',
    },
    {
      id: 'auth',
      span: 'lg:col-span-5',
      icon: Lock,
      tag: 'NestJS HttpOnly · SecureStore',
      title: t('cards.auth.title'),
      body: t('cards.auth.body'),
      code: 'POST /auth/refresh -> single-flight queue',
    },
    {
      id: 'design',
      span: 'lg:col-span-5',
      icon: Palette,
      tag: '60-30-10 · Jakob · No Emojis',
      title: t('cards.design.title'),
      body: t('cards.design.body'),
      code: '#0A0A0C -> #121216 · #E5C07B keystone',
    },
    {
      id: 'motion',
      span: 'lg:col-span-7',
      icon: Zap,
      tag: 'Emil Kowalski · Multi-Step · 0 CLS',
      title: t('cards.motion.title'),
      body: t('cards.motion.body'),
      code: 'Cmd+K: 0ms · Press: active:scale-[0.97]',
    },
  ] as const;

  return (
    <section className="border-y border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.id}
                className={`flex flex-col justify-between rounded-2xl border border-border bg-card p-6 ${card.span}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-secondary">
                      <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">{card.tag}</span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{card.body}</p>
                </div>

                <pre className="mt-6 overflow-x-auto rounded-xl border border-border bg-background/80 px-4 py-3 font-mono text-xs text-accent">
                  <code>{card.code}</code>
                </pre>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
