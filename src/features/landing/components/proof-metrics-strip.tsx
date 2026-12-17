import { getTranslations } from 'next-intl/server';
import type { AppLocale } from '@/i18n/routing';

export async function ProofMetricsStrip({ locale }: { readonly locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: 'metrics' });

  const metrics = [
    { value: '12', label: t('skillsLabel'), detail: t('skillsDetail') },
    { value: '6', label: t('agentsLabel'), detail: t('agentsDetail') },
    { value: '3', label: t('hooksLabel'), detail: t('hooksDetail') },
    { value: '16', label: t('templatesLabel'), detail: t('templatesDetail') },
  ] as const;

  return (
    <section className="border-b border-border bg-card/40">
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-border sm:grid-cols-4 sm:divide-y-0">
        {metrics.map((metric) => (
          <div key={metric.label} className="px-6 py-7">
            <p className="font-mono text-2xl font-semibold tracking-tight text-foreground tabular-nums sm:text-3xl">
              {metric.value}
            </p>
            <p className="mt-1 text-sm font-medium text-foreground">{metric.label}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{metric.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
