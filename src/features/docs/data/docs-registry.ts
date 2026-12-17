import { DOCS_CRAFT_PART_2 } from './docs-arch-extend.data';
import { DOCS_CORE_PART_2 } from './docs-cli-skills.data';
import { DOCS_CORE_PART_1 } from './docs-core.data';
import { DOCS_CRAFT_PART_1 } from './docs-craft.data';
import type { DocArticle, DocNavGroup, DocSlug } from '../schemas/doc.schema';

export const DOC_ARTICLES: readonly DocArticle[] = [
  ...DOCS_CORE_PART_1,
  ...DOCS_CORE_PART_2,
  ...DOCS_CRAFT_PART_1,
  ...DOCS_CRAFT_PART_2,
];

const ARTICLE_MAP: ReadonlyMap<DocSlug, DocArticle> = new Map(
  DOC_ARTICLES.map((article) => [article.slug, article]),
);

export const DOC_NAV_GROUPS: readonly DocNavGroup[] = [
  {
    id: 'overview',
    label: { en: 'Overview', fr: 'Introduction' },
    items: DOC_ARTICLES.filter((a) => a.group === 'overview').map((a) => ({
      slug: a.slug,
      title: a.title,
    })),
  },
  {
    id: 'guides',
    label: { en: 'Workflow & CLI', fr: 'Workflow & CLI' },
    items: DOC_ARTICLES.filter((a) => a.group === 'guides').map((a) => ({
      slug: a.slug,
      title: a.title,
    })),
  },
  {
    id: 'architecture',
    label: { en: 'Architecture & Craft', fr: 'Architecture & Craft' },
    items: DOC_ARTICLES.filter((a) => a.group === 'architecture').map((a) => ({
      slug: a.slug,
      title: a.title,
    })),
  },
];

export function getDocArticle(slug: string): DocArticle | null {
  return ARTICLE_MAP.get(slug as DocSlug) ?? null;
}

export function getPrevNextDocs(slug: DocSlug): {
  readonly prev: DocArticle | null;
  readonly next: DocArticle | null;
} {
  const index = DOC_ARTICLES.findIndex((article) => article.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? (DOC_ARTICLES[index - 1] ?? null) : null,
    next: index < DOC_ARTICLES.length - 1 ? (DOC_ARTICLES[index + 1] ?? null) : null,
  };
}
