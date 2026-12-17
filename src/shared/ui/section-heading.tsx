import { cn } from '@/shared/lib/cn';

export interface SectionHeadingProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly className?: string;
}

export function SectionHeading({ eyebrow, title, subtitle, className }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl space-y-3', className)}>
      <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="text-base leading-relaxed text-pretty text-muted-foreground">{subtitle}</p>
      ) : null}
    </div>
  );
}
