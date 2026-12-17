'use client';

import * as React from 'react';
import { Bot, Layers, RotateCcw, Search, ShieldAlert, Sparkles, Terminal } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { AppLocale } from '@/i18n/routing';
import { cn } from '@/shared/lib/cn';
import { CopyCommandBar } from '@/shared/ui/copy-command-bar';
import { TactileButton } from '@/shared/ui/tactile-button';
import { TAARUU_AGENTS, TAARUU_CLI_COMMANDS, TAARUU_HOOKS, TAARUU_PROFILES } from '../data/agents-profiles.data';
import { TAARUU_SKILLS } from '../data/skills.data';

type TabKey = 'skills' | 'agents' | 'profiles' | 'cli';

export function CatalogExplorer({ locale }: { readonly locale: AppLocale }) {
  const t = useTranslations('catalog');
  const [tab, setTab] = React.useState<TabKey>('skills');
  const [stackFilter, setStackFilter] = React.useState<string>('all');
  const [query, setQuery] = React.useState('');

  const normalized = query.trim().toLowerCase();

  const filteredSkills = TAARUU_SKILLS.filter((skill) => {
    const matchesStack = stackFilter === 'all' || skill.stacks.includes(stackFilter);
    const haystack = `${skill.id} ${skill.title[locale]} ${skill.summary[locale]}`.toLowerCase();
    return matchesStack && (!normalized || haystack.includes(normalized));
  });

  const filteredAgents = TAARUU_AGENTS.filter((agent) => {
    const haystack = `${agent.id} ${agent.role[locale]} ${agent.description[locale]}`.toLowerCase();
    return !normalized || haystack.includes(normalized);
  });

  const filteredCli = TAARUU_CLI_COMMANDS.filter((item) => {
    const haystack = `${item.command} ${item.summary[locale]} ${item.example}`.toLowerCase();
    return !normalized || haystack.includes(normalized);
  });

  function resetFilters() {
    setStackFilter('all');
    setQuery('');
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'skills', label: `${t('tabs.skills')} (12)`, icon: Sparkles },
              { id: 'agents', label: `${t('tabs.agents')} (6)`, icon: Bot },
              { id: 'profiles', label: `${t('tabs.profiles')} (7)`, icon: Layers },
              { id: 'cli', label: `${t('tabs.cli')} (8)`, icon: Terminal },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  'inline-flex h-9 items-center gap-2 rounded-lg px-3 text-xs font-medium transition-[transform,colors] duration-150 active:scale-[0.97]',
                  tab === item.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-muted-foreground hover:text-foreground',
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            aria-label={t('searchPlaceholder')}
            className="h-10 w-full rounded-lg border border-border bg-background pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none"
          />
        </div>
      </div>

      {tab === 'skills' ? (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'nextjs', 'react', 'expo'] as const).map((stack) => (
              <button
                key={stack}
                type="button"
                onClick={() => setStackFilter(stack)}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-150',
                  stackFilter === stack
                    ? 'border-accent bg-accent/15 text-accent'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground',
                )}
              >
                {stack === 'all' ? t('allStacks') : stack}
              </button>
            ))}
          </div>

          {filteredSkills.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-card p-12 text-center">
              <p className="text-sm text-muted-foreground">{t('emptyFiltered')}</p>
              <TactileButton variant="secondary" size="sm" onClick={resetFilters}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('resetButton')}</span>
              </TactileButton>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredSkills.map((skill) => (
                <article
                  key={skill.id}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-accent">{skill.id}</span>
                      <span className="rounded-full border border-border bg-secondary px-2 py-0.5 text-[10px] uppercase text-muted-foreground">
                        {skill.domain}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold text-foreground">{skill.title[locale]}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-pretty text-muted-foreground">
                      {skill.summary[locale]}
                    </p>
                  </div>
                  <ul className="mt-4 space-y-1.5 border-t border-border pt-3 text-xs text-muted-foreground">
                    {skill.rules[locale].map((rule) => (
                      <li key={rule} className="flex items-center gap-2">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}
        </div>
      ) : null}

      {tab === 'agents' ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredAgents.map((agent) => (
            <article key={agent.id} className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5">
              <div>
                <p className="font-mono text-xs text-accent">{agent.id}</p>
                <h3 className="mt-2 text-base font-semibold text-foreground">{agent.role[locale]}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{agent.description[locale]}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-3">
                {agent.tools.map((tool) => (
                  <span key={tool} className="rounded bg-secondary px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {tab === 'profiles' ? (
        <div className="space-y-8">
          <div className="grid gap-4 md:grid-cols-2">
            {TAARUU_PROFILES.map((profile) => (
              <article key={profile.id} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-accent">{profile.id}</span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {profile.skillsCount} skills · {profile.agentsCount} agents
                  </span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-foreground">{profile.name}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{profile.description[locale]}</p>
              </article>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {TAARUU_HOOKS.map((hook) => (
              <article key={hook.id} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground">
                    <ShieldAlert className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {hook.id}
                  </span>
                  <span className="rounded border border-border bg-secondary px-2 py-0.5 font-mono text-[10px] text-accent">
                    {hook.enforcement}
                  </span>
                </div>
                <p className="mt-2 font-mono text-[11px] text-muted-foreground">{hook.event}</p>
                <p className="mt-2 text-sm text-muted-foreground">{hook.summary[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {tab === 'cli' ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredCli.map((item) => (
            <article key={item.command} className="space-y-3 rounded-2xl border border-border bg-card p-5">
              <div>
                <h3 className="font-mono text-sm font-semibold text-foreground">{item.command}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.summary[locale]}</p>
              </div>
              <CopyCommandBar command={item.example} />
            </article>
          ))}
        </div>
      ) : null}
    </div>
  );
}
