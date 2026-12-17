'use client';

import * as React from 'react';
import { BookOpen, ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { cn } from '@/shared/lib/cn';
import { DOC_NAV_GROUPS } from '../data/docs-registry';
import type { DocSlug } from '../schemas/doc.schema';

export function DocsSidebar({
  locale,
  activeSlug,
}: {
  readonly locale: AppLocale;
  readonly activeSlug: DocSlug;
}) {
  const t = useTranslations('docs');
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const navContent = (
    <div className="space-y-6">
      {DOC_NAV_GROUPS.map((group) => (
        <div key={group.id} className="space-y-2">
          <p className="px-2.5 font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
            {group.label[locale]}
          </p>
          <ul className="space-y-1">
            {group.items.map((item) => {
              const isActive = item.slug === activeSlug;
              return (
                <li key={item.slug}>
                  <Link
                    href={`/docs/${item.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center rounded-lg px-2.5 py-2 text-sm transition-colors duration-150',
                      isActive
                        ? 'bg-secondary font-medium text-accent'
                        : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground',
                    )}
                  >
                    {item.title[locale]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <aside aria-label={t('sidebarAria')} className="lg:sticky lg:top-24 lg:self-start">
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex h-11 w-full items-center justify-between rounded-xl border border-border bg-card px-4 text-sm font-medium text-foreground"
        >
          <span className="inline-flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>{t('mobileMenuLabel')}</span>
          </span>
          <ChevronDown
            className={cn('h-4 w-4 transition-transform duration-150', mobileOpen ? 'rotate-180' : '')}
            aria-hidden="true"
          />
        </button>
        {mobileOpen ? <div className="mt-2 rounded-xl border border-border bg-card p-4">{navContent}</div> : null}
      </div>

      <div className="hidden lg:block">{navContent}</div>
    </aside>
  );
}
