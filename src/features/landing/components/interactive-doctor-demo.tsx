'use client';

import * as React from 'react';
import { Check, RotateCcw, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { AppLocale } from '@/i18n/routing';
import { cn } from '@/shared/lib/cn';
import { SectionHeading } from '@/shared/ui/section-heading';
import { TactileButton } from '@/shared/ui/tactile-button';

interface AuditRule {
  readonly id: string;
  readonly penalty: number;
  readonly action: 'DENY' | 'ASK';
  readonly label: { readonly en: string; readonly fr: string };
  readonly fix: { readonly en: string; readonly fr: string };
}

const AUDIT_RULES: readonly AuditRule[] = [
  {
    id: 'token-storage',
    penalty: 20,
    action: 'DENY',
    label: { en: 'JWT stored in browser storage', fr: 'JWT stocké en navigateur' },
    fix: {
      en: 'httpRequest() enforces credentials: "include" + HttpOnly cookies or expo-secure-store.',
      fr: 'httpRequest() impose credentials: "include" + cookies HttpOnly ou expo-secure-store.',
    },
  },
  {
    id: 'ts-any',
    penalty: 12,
    action: 'ASK',
    label: { en: 'Unsafe untyped (any) API cast', fr: 'Cast non typé (any) sur API' },
    fix: {
      en: 'Zod Schema + z.infer<typeof Schema> validates payloads at the boundary.',
      fr: 'Schéma Zod + z.infer<typeof Schema> valide chaque frontière externe.',
    },
  },
  {
    id: 'css-all-transition',
    penalty: 8,
    action: 'ASK',
    label: { en: 'Unscoped CSS all-property transitions', fr: 'Transitions CSS non ciblées (all)' },
    fix: {
      en: 'GPU-only transition-[transform,opacity] honoring prefers-reduced-motion.',
      fr: 'Uniquement transition-[transform,opacity] sur GPU avec reduced-motion.',
    },
  },
  {
    id: 'raw-emoji',
    penalty: 8,
    action: 'ASK',
    label: { en: 'Raw UI emojis & mixed icons', fr: 'Emojis UI & icônes mixtes' },
    fix: {
      en: 'Standardized Lucide / Phosphor icons with uniform 1.5px stroke weight.',
      fr: 'Jeu vectoriel unifié Lucide / Phosphor à épaisseur constante.',
    },
  },
  {
    id: 'flat-form',
    penalty: 8,
    action: 'ASK',
    label: { en: '9-field monolithic flat form', fr: 'Formulaire plat à 9 champs' },
    fix: {
      en: 'Converted into MultiStepForm with progress bar and preserved step state.',
      fr: 'Transformé en MultiStepForm avec barre de progression et état conservé.',
    },
  },
];

export function InteractiveDoctorDemo({ locale }: { readonly locale: AppLocale }) {
  const t = useTranslations('doctorDemo');
  const [brokenIds, setBrokenIds] = React.useState<readonly string[]>(['token-storage', 'ts-any']);

  function toggleRule(id: string) {
    setBrokenIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  const penalty = AUDIT_RULES.reduce((sum, rule) => (brokenIds.includes(rule.id) ? sum + rule.penalty : sum), 0);
  const score = Math.max(0, 100 - penalty);
  const grade = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : score >= 60 ? 'D' : 'F';
  const activeIssues = AUDIT_RULES.filter((rule) => brokenIds.includes(rule.id));

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />
        <div className="flex items-center gap-2">
          <TactileButton variant="secondary" size="sm" onClick={() => setBrokenIds([])}>
            <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{t('fixAllButton')}</span>
          </TactileButton>
          <TactileButton
            variant="ghost"
            size="sm"
            onClick={() => setBrokenIds(['token-storage', 'ts-any', 'css-all-transition'])}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('resetButton')}</span>
          </TactileButton>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{t('togglePrompt')}</p>
          {AUDIT_RULES.map((rule) => {
            const active = brokenIds.includes(rule.id);
            return (
              <button
                key={rule.id}
                type="button"
                onClick={() => toggleRule(rule.id)}
                className={cn(
                  'flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left transition-[transform,colors] duration-150 active:scale-[0.99]',
                  active ? 'border-destructive/50 bg-card' : 'border-border bg-card/60 hover:border-accent/50',
                )}
              >
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-foreground">{rule.label[locale]}</p>
                  <p className="font-mono text-xs text-muted-foreground tabular-nums">
                    -{rule.penalty} pts · Hook: {rule.action}
                  </p>
                </div>
                <span
                  className={cn(
                    'rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium',
                    active ? 'bg-destructive/15 text-destructive' : 'bg-accent/15 text-accent',
                  )}
                >
                  {active ? rule.action : 'PASS'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 lg:col-span-7">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{t('scorecardLabel')}</p>
                <p className="mt-1 font-mono text-3xl font-semibold text-foreground tabular-nums">
                  {score}/100 <span className="text-accent">({grade})</span>
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background px-3.5 py-2 font-mono text-xs text-muted-foreground tabular-nums">
                {activeIssues.length} {t('findingsCount')}
              </div>
            </div>

            {activeIssues.length === 0 ? (
              <div className="flex items-start gap-3 rounded-xl border border-accent/30 bg-accent/10 p-4">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-foreground">{t('cleanTitle')}</p>
                  <p className="text-sm text-muted-foreground">{t('cleanBody')}</p>
                </div>
              </div>
            ) : (
              <ul className="space-y-3">
                {activeIssues.map((issue) => (
                  <li key={issue.id} className="rounded-xl border border-border bg-background/70 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                        <ShieldAlert className="h-4 w-4 text-destructive" aria-hidden="true" />
                        {issue.label[locale]}
                      </span>
                      <span className="font-mono text-xs text-destructive">{issue.action}</span>
                    </div>
                    <p className="mt-1.5 text-sm text-muted-foreground">{issue.fix[locale]}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 border-t border-border pt-4 font-mono text-xs text-muted-foreground">
            <span>$ taaruu doctor . --json</span>
          </div>
        </div>
      </div>
    </section>
  );
}
