import { Code2, FlaskConical, Layers } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import type { DocSection } from '../schemas/doc.schema';

export async function DocsToc({
  locale,
  sections,
}: {
  readonly locale: AppLocale;
  readonly sections: readonly DocSection[];
}) {
  const t = await getTranslations({ locale, namespace: 'docs' });

  return (
    <aside aria-label={t('tocTitle')} className="hidden xl:sticky xl:top-24 xl:block xl:self-start">
      <div className="space-y-6">
        <div className="space-y-2.5">
          <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
            {t('tocTitle')}
          </p>
          <ul className="space-y-2 border-l border-border pl-3.5 text-sm">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-muted-foreground transition-colors duration-150 hover:text-foreground"
                >
                  {section.title[locale]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 border-t border-border pt-5 text-xs text-muted-foreground">
          <Link href="/catalog" className="flex items-center gap-2 py-1 hover:text-foreground">
            <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{t('browseCatalog')}</span>
          </Link>
          <Link href="/playground" className="flex items-center gap-2 py-1 hover:text-foreground">
            <FlaskConical className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{t('openPlayground')}</span>
          </Link>
          <a
            href="https://github.com/nosleepman1/taaruu"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 py-1 hover:text-foreground"
          >
            <Code2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>nosleepman1/taaruu</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
