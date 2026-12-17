import type { AppLocale } from '@/i18n/routing';

export const DOC_SLUGS = [
  'getting-started',
  'installation',
  'cli-reference',
  'skills',
  'agents-hooks',
  'design-system',
  'auth-architecture',
  'extending',
] as const;

export type DocSlug = (typeof DOC_SLUGS)[number];

export interface LocalizedValue<T = string> {
  readonly en: T;
  readonly fr: T;
}

export type DocBlock =
  | { readonly type: 'paragraph'; readonly text: LocalizedValue }
  | { readonly type: 'code'; readonly label?: string; readonly code: string }
  | { readonly type: 'list'; readonly items: LocalizedValue<readonly string[]> }
  | {
      readonly type: 'callout';
      readonly tone: 'note' | 'tip' | 'warning';
      readonly title: LocalizedValue;
      readonly body: LocalizedValue;
    }
  | {
      readonly type: 'table';
      readonly headers: LocalizedValue<readonly string[]>;
      readonly rows: LocalizedValue<readonly (readonly string[])[]>;
    };

export interface DocSection {
  readonly id: string;
  readonly title: LocalizedValue;
  readonly blocks: readonly DocBlock[];
}

export interface DocArticle {
  readonly slug: DocSlug;
  readonly group: 'overview' | 'guides' | 'architecture';
  readonly title: LocalizedValue;
  readonly description: LocalizedValue;
  readonly sections: readonly DocSection[];
}

export interface DocNavGroup {
  readonly id: DocArticle['group'];
  readonly label: LocalizedValue;
  readonly items: readonly { readonly slug: DocSlug; readonly title: LocalizedValue }[];
}

export function pickLocale<T>(value: LocalizedValue<T>, locale: AppLocale): T {
  return value[locale];
}
