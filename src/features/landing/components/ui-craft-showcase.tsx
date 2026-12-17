'use client';

import * as React from 'react';
import { toast } from 'sonner';
import { useTranslations } from 'next-intl';
import { MultiStepForm, type FormStep } from '@/shared/ui/multi-step-form';
import { SectionHeading } from '@/shared/ui/section-heading';
import { SkeletonCard } from '@/shared/ui/skeleton-card';
import { SocialAuthButtons, type OAuthProvider } from '@/shared/ui/social-auth-buttons';
import { StatusBadge } from '@/shared/ui/status-badge';
import { TactileButton } from '@/shared/ui/tactile-button';

export function UiCraftShowcase() {
  const t = useTranslations('craftLab');
  const [isSkeletonMode, setIsSkeletonMode] = React.useState(false);
  const [isButtonLoading, setIsButtonLoading] = React.useState(false);
  const [activeOAuth, setActiveOAuth] = React.useState<OAuthProvider | null>(null);
  const [projectName, setProjectName] = React.useState('acme-platform');
  const [selectedStack, setSelectedStack] = React.useState<'nextjs' | 'react' | 'expo'>('nextjs');

  function triggerSimulatedAction() {
    setIsButtonLoading(true);
    window.setTimeout(() => {
      setIsButtonLoading(false);
      toast.success(t('toastAction'));
    }, 650);
  }

  function handleOAuthSelect(provider: OAuthProvider) {
    setActiveOAuth(provider);
    window.setTimeout(() => {
      setActiveOAuth(null);
      toast.success(`${provider.toUpperCase()} OAuth ready`);
    }, 600);
  }

  const wizardSteps: readonly FormStep[] = [
    {
      id: 'workspace',
      title: t('wizard.step1Title'),
      description: t('wizard.step1Desc'),
      validate: () => projectName.trim().length >= 2,
      content: (
        <div className="space-y-2">
          <label htmlFor="demo-project-name" className="block text-xs font-medium text-foreground">
            {t('wizard.projectLabel')}
          </label>
          <input
            id="demo-project-name"
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none"
          />
        </div>
      ),
    },
    {
      id: 'stack',
      title: t('wizard.step2Title'),
      description: t('wizard.step2Desc'),
      content: (
        <div className="grid grid-cols-3 gap-2">
          {(['nextjs', 'react', 'expo'] as const).map((stack) => (
            <button
              key={stack}
              type="button"
              onClick={() => setSelectedStack(stack)}
              className={`rounded-xl border px-3 py-3 text-xs font-medium transition-colors duration-150 ${
                selectedStack === stack
                  ? 'border-accent bg-accent/15 text-accent'
                  : 'border-border bg-background text-muted-foreground hover:text-foreground'
              }`}
            >
              {stack}
            </button>
          ))}
        </div>
      ),
    },
    {
      id: 'summary',
      title: t('wizard.step3Title'),
      description: t('wizard.step3Desc'),
      content: (
        <div className="rounded-xl border border-border bg-background p-4 font-mono text-xs text-muted-foreground">
          <p className="text-foreground">taaruu init --profile frontend-{selectedStack}</p>
          <p className="mt-1">taaruu scaffold feature {projectName || 'app'} --stack {selectedStack}</p>
        </div>
      ),
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <article className="space-y-6 rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-foreground">{t('tactileTitle')}</h3>
              <p className="text-xs text-muted-foreground">{t('tactileSubtitle')}</p>
            </div>
            <StatusBadge label="active:scale-[0.97]" tone="success" />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <TactileButton variant="primary" isLoading={isButtonLoading} onClick={triggerSimulatedAction}>
              {t('runAction')}
            </TactileButton>
            <TactileButton variant="secondary" onClick={() => setIsSkeletonMode((prev) => !prev)}>
              {isSkeletonMode ? t('showLoaded') : t('showSkeleton')}
            </TactileButton>
          </div>

          {isSkeletonMode ? (
            <SkeletonCard rows={3} />
          ) : (
            <div className="space-y-3 rounded-xl border border-border bg-background/70 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-foreground">{t('loadedTitle')}</p>
                <StatusBadge label="0 CLS" tone="neutral" />
              </div>
              <p className="text-sm text-muted-foreground">{t('loadedBody')}</p>
            </div>
          )}

          <div className="border-t border-border pt-5">
            <p className="mb-3 text-xs font-medium text-muted-foreground">{t('socialAuthTitle')}</p>
            <SocialAuthButtons
              providers={['google', 'apple', 'github']}
              activeProvider={activeOAuth}
              onSelectProvider={handleOAuthSelect}
            />
          </div>
        </article>

        <article className="space-y-5 rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-foreground">{t('wizardCardTitle')}</h3>
              <p className="text-xs text-muted-foreground">{t('wizardCardSubtitle')}</p>
            </div>
            <StatusBadge label="MultiStepForm" tone="warning" />
          </div>

          <MultiStepForm
            steps={wizardSteps}
            submitLabel={t('wizardSubmit')}
            onSubmit={() => {
              toast.success(`Scaffold command ready for ${projectName} (${selectedStack})`);
            }}
          />
        </article>
      </div>
    </section>
  );
}
