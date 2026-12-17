'use client';

import * as React from 'react';
import { BookOpen, Bot, CornerDownLeft, RotateCcw, Search, Sparkles, Terminal, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { TAARUU_AGENTS, TAARUU_SKILLS } from '@/features/catalog';
import { DOC_ARTICLES } from '@/features/docs';
import { useRouter } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { cn } from '@/shared/lib/cn';
import { useUiStore } from '@/shared/stores/ui.store';

interface SearchEntry {
  readonly id: string;
  readonly kind: 'doc' | 'skill' | 'agent' | 'page';
  readonly title: string;
  readonly subtitle: string;
  readonly href: string;
}

export function CommandPalette({ locale }: { readonly locale: AppLocale }) {
  const isOpen = useUiStore((state) => state.isCommandOpen);
  const close = useUiStore((state) => state.closeCommand);
  const toggle = useUiStore((state) => state.toggleCommand);

  React.useEffect(() => {
    function onGlobalKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        toggle();
        return;
      }
      if (event.key === 'Escape' && isOpen) {
        event.preventDefault();
        close();
      }
    }
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, [isOpen, close, toggle]);

  if (!isOpen) return null;

  return <CommandPaletteDialog locale={locale} onClose={close} />;
}

function CommandPaletteDialog({
  locale,
  onClose,
}: {
  readonly locale: AppLocale;
  readonly onClose: () => void;
}) {
  const t = useTranslations('command');
  const router = useRouter();
  const [query, setQuery] = React.useState('');
  const [activeIndex, setActiveIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const entries: readonly SearchEntry[] = React.useMemo(() => {
    const pages: SearchEntry[] = [
      { id: 'page-catalog', kind: 'page', title: t('catalogTitle'), subtitle: '/catalog', href: '/catalog' },
      { id: 'page-playground', kind: 'page', title: t('playgroundTitle'), subtitle: '/playground', href: '/playground' },
    ];
    const docs: SearchEntry[] = DOC_ARTICLES.map((doc) => ({
      id: `doc-${doc.slug}`,
      kind: 'doc',
      title: doc.title[locale],
      subtitle: doc.description[locale],
      href: `/docs/${doc.slug}`,
    }));
    const skills: SearchEntry[] = TAARUU_SKILLS.map((skill) => ({
      id: `skill-${skill.id}`,
      kind: 'skill',
      title: skill.id,
      subtitle: skill.title[locale],
      href: '/catalog',
    }));
    const agents: SearchEntry[] = TAARUU_AGENTS.map((agent) => ({
      id: `agent-${agent.id}`,
      kind: 'agent',
      title: agent.id,
      subtitle: agent.role[locale],
      href: '/catalog',
    }));
    return [...pages, ...docs, ...skills, ...agents];
  }, [locale, t]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 10);
    return entries
      .filter((item) => `${item.title} ${item.subtitle}`.toLowerCase().includes(q))
      .slice(0, 12);
  }, [entries, query]);

  function navigateTo(href: string) {
    onClose();
    router.push(href);
  }

  function onInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown' && filtered.length > 0) {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === 'ArrowUp' && filtered.length > 0) {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === 'Enter') {
      const selected = filtered[activeIndex];
      if (selected) {
        event.preventDefault();
        navigateTo(selected.href);
      }
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('dialogAria')}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder={t('placeholder')}
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t('closeAria')}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <p className="text-sm text-muted-foreground">{t('empty')}</p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('reset')}</span>
              </button>
            </div>
          ) : (
            <ul role="listbox" className="space-y-1">
              {filtered.map((item, idx) => {
                const Icon =
                  item.kind === 'doc'
                    ? BookOpen
                    : item.kind === 'skill'
                      ? Sparkles
                      : item.kind === 'agent'
                        ? Bot
                        : Terminal;
                const isSelected = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => navigateTo(item.href)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={cn(
                        'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-100',
                        isSelected ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground',
                      )}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-foreground">{item.title}</p>
                          <p className="truncate text-xs text-muted-foreground">{item.subtitle}</p>
                        </div>
                      </div>
                      <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
