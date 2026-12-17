import { AlertTriangle, ArrowLeft, ArrowRight, Info, Sparkles } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { CopyCommandBar } from '@/shared/ui/copy-command-bar';
import { getPrevNextDocs } from '../data/docs-registry';
import type { DocArticle, DocBlock } from '../schemas/doc.schema';

function renderBlock(block: DocBlock, locale: AppLocale, index: number) {
  if (block.type === 'paragraph') {
    return (
      <p key={index} className="text-base leading-relaxed text-pretty text-muted-foreground">
        {block.text[locale]}
      </p>
    );
  }

  if (block.type === 'code') {
    const lines = block.code.split('\n');
    if (lines.length === 1) {
      return <CopyCommandBar key={index} command={block.code} label={block.label} />;
    }
    return (
      <div key={index} className="overflow-hidden rounded-xl border border-border bg-card">
        {block.label ? (
          <div className="border-b border-border bg-secondary/50 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {block.label}
          </div>
        ) : null}
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground sm:text-sm">
          <code>{block.code}</code>
        </pre>
      </div>
    );
  }

  if (block.type === 'list') {
    return (
      <ul key={index} className="space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {block.items[locale].map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (block.type === 'callout') {
    const Icon = block.tone === 'warning' ? AlertTriangle : block.tone === 'tip' ? Sparkles : Info;
    return (
      <div key={index} className="rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>{block.title[locale]}</span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-pretty text-muted-foreground">{block.body[locale]}</p>
      </div>
    );
  }

  return (
    <div key={index} className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="border-b border-border bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
          <tr>
            {block.headers[locale].map((head) => (
              <th key={head} className="px-4 py-3 font-medium">
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {block.rows[locale].map((row, rowIdx) => (
            <tr key={rowIdx}>
              {row.map((cell, cellIdx) => (
                <td
                  key={cellIdx}
                  className={cellIdx === 0 ? 'px-4 py-3 font-mono text-xs text-foreground' : 'px-4 py-3 text-muted-foreground'}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export async function DocsArticleView({
  locale,
  article,
}: {
  readonly locale: AppLocale;
  readonly article: DocArticle;
}) {
  const t = await getTranslations({ locale, namespace: 'docs' });
  const { prev, next } = getPrevNextDocs(article.slug);

  return (
    <article className="min-w-0 space-y-10">
      <header className="space-y-3 border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">{t('eyebrow')}</p>
        <h1 className="text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
          {article.title[locale]}
        </h1>
        <p className="text-base leading-relaxed text-pretty text-muted-foreground">{article.description[locale]}</p>
      </header>

      <div className="space-y-10">
        {article.sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {section.title[locale]}
            </h2>
            <div className="space-y-4">
              {section.blocks.map((block, idx) => renderBlock(block, locale, idx))}
            </div>
          </section>
        ))}
      </div>

      <nav aria-label={t('paginationAria')} className="grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/docs/${prev.slug}`}
            className="group flex flex-col gap-1 rounded-xl border border-border bg-card p-4 transition-colors duration-150 hover:border-accent/50"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {t('previous')}
            </span>
            <span className="text-sm font-semibold text-foreground">{prev.title[locale]}</span>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={`/docs/${next.slug}`}
            className="group flex flex-col items-end gap-1 rounded-xl border border-border bg-card p-4 text-right transition-colors duration-150 hover:border-accent/50"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              {t('next')}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold text-foreground">{next.title[locale]}</span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
