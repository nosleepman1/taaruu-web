import Image from 'next/image';
import { ShieldCheck } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';

export async function SiteFooter({ locale }: { readonly locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: 'footer' });

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <Image src="/brand/taaruu-logo.svg" alt="Taaruu" width={26} height={26} className="rounded-md" />
              <span className="text-sm font-semibold text-foreground">Taaruu</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-pretty text-muted-foreground">
              {t('tagline')}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{t('dogfoodBadge')}</span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground">{t('docsTitle')}</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/docs/getting-started" className="hover:text-foreground">
                  {t('links.gettingStarted')}
                </Link>
              </li>
              <li>
                <Link href="/docs/installation" className="hover:text-foreground">
                  {t('links.installation')}
                </Link>
              </li>
              <li>
                <Link href="/docs/cli-reference" className="hover:text-foreground">
                  {t('links.cli')}
                </Link>
              </li>
              <li>
                <Link href="/docs/design-system" className="hover:text-foreground">
                  {t('links.designSystem')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground">{t('ecosystemTitle')}</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/catalog" className="hover:text-foreground">
                  {t('links.catalog')}
                </Link>
              </li>
              <li>
                <Link href="/playground" className="hover:text-foreground">
                  {t('links.playground')}
                </Link>
              </li>
              <li>
                <a href="/install.sh" className="font-mono text-xs hover:text-foreground">
                  /install.sh
                </a>
              </li>
              <li>
                <a href="/install.ps1" className="font-mono text-xs hover:text-foreground">
                  /install.ps1
                </a>
              </li>
              <li>
                <a
                  href="https://www.npmjs.com/package/taaruu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs hover:text-foreground"
                >
                  npm: taaruu
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/nosleepman1/taaruu/releases/tag/v1.2.0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground"
                >
                  Release v1.2.0
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>{t('copyright')}</p>
          <p className="font-mono">taaruu.abdallahdiouf.xyz</p>
        </div>
      </div>
    </footer>
  );
}
