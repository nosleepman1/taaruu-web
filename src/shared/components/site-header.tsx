'use client';

import * as React from 'react';
import Image from 'next/image';
import { ExternalLink, Globe, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { cn } from '@/shared/lib/cn';
import { useUiStore } from '@/shared/stores/ui.store';

export function SiteHeader({ locale }: { readonly locale: AppLocale }) {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const openCommand = useUiStore((state) => state.openCommand);
  const theme = useUiStore((state) => state.theme);
  const toggleTheme = useUiStore((state) => state.toggleTheme);

  const nextLocale: AppLocale = locale === 'fr' ? 'en' : 'fr';
  const navItems = [
    { href: '/docs/getting-started', label: t('docs'), active: pathname.startsWith('/docs') },
    { href: '/catalog', label: t('catalog'), active: pathname.startsWith('/catalog') },
    { href: '/playground', label: t('playground'), active: pathname.startsWith('/playground') },
  ] as const;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/brand/taaruu-logo.svg" alt="Taaruu" width={28} height={28} priority className="rounded-md" />
            <span className="text-sm font-semibold tracking-tight text-foreground">Taaruu</span>
            <span className="hidden rounded-full border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-accent sm:inline-flex">
              v1.2.0
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-150',
                  item.active ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommand}
            aria-label={t('searchAria')}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-3 text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t('searchLabel')}</span>
            <kbd className="hidden rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-foreground sm:inline">
              Ctrl K
            </kbd>
          </button>

          <Link
            href={pathname || '/'}
            locale={nextLocale}
            aria-label={t('switchLocaleAria')}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
          >
            <Globe className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span className="uppercase tabular-nums">{nextLocale}</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t('toggleThemeAria')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-[transform,colors] duration-150 hover:text-foreground active:scale-[0.95] motion-reduce:active:scale-100"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="https://github.com/nosleepman1/taaruu"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97] motion-reduce:active:scale-100 sm:inline-flex"
          >
            <span>GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={t('menuAria')}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav aria-label="Mobile navigation" className="border-t border-border bg-background px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium',
                  item.active ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
