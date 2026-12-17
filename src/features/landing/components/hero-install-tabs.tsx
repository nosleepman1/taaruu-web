'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { cn } from '@/shared/lib/cn';
import { CopyCommandBar } from '@/shared/ui/copy-command-bar';

type InstallTab = 'posix' | 'windows' | 'claude' | 'project';

const INSTALL_COMMANDS: Record<InstallTab, string> = {
  posix: 'curl -fsSL https://taaruu.abdallahdiouf.xyz/install.sh | sh',
  windows: 'irm https://taaruu.abdallahdiouf.xyz/install.ps1 | iex',
  claude: '/plugin marketplace add nosleepman1/taaruu && /plugin install taaruu@taaruu',
  project: 'taaruu init --profile frontend-nextjs --target both --dest .',
};

export function HeroInstallTabs() {
  const t = useTranslations('hero');
  const [active, setActive] = React.useState<InstallTab>('posix');

  const tabs: readonly { readonly id: InstallTab; readonly label: string }[] = [
    { id: 'posix', label: 'macOS / Linux' },
    { id: 'windows', label: 'Windows' },
    { id: 'claude', label: 'Claude Code' },
    { id: 'project', label: 'Project CLI' },
  ];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label={t('installTabsAria')}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            onClick={() => setActive(tab.id)}
            className={cn(
              'rounded-lg px-2.5 py-1 text-xs font-medium transition-colors duration-150',
              active === tab.id
                ? 'bg-secondary text-foreground ring-1 ring-border'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <CopyCommandBar command={INSTALL_COMMANDS[active]} copiedMessage={t('copiedToast')} />
    </div>
  );
}
