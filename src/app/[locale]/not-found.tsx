'use client';

import { ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { TactileButton } from '@/shared/ui/tactile-button';

export default function LocaleNotFound() {
  const t = useTranslations('notFound');

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-start justify-center px-4 py-20 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">{t('eyebrow')}</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{t('title')}</h1>
      <p className="mt-3 text-base text-muted-foreground">{t('body')}</p>
      <Link href="/" className="mt-8">
        <TactileButton variant="primary" size="lg">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t('cta')}</span>
        </TactileButton>
      </Link>
    </main>
  );
}
