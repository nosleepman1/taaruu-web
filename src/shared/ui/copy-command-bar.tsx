'use client';

import * as React from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/shared/lib/cn';

export interface CopyCommandBarProps {
  readonly command: string;
  readonly label?: string;
  readonly copiedMessage?: string;
  readonly className?: string;
}

export function CopyCommandBar({
  command,
  label,
  copiedMessage = 'Copied to clipboard',
  className,
}: CopyCommandBarProps) {
  const [copied, setCopied] = React.useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      toast.success(copiedMessage);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Clipboard permission unavailable');
    }
  }

  return (
    <div
      className={cn(
        'group flex items-center justify-between gap-3 rounded-xl border border-border bg-card/90 px-4 py-2.5',
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <Terminal className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
        <div className="min-w-0">
          {label ? <p className="text-[11px] font-medium text-muted-foreground">{label}</p> : null}
          <code className="block truncate font-mono text-xs text-foreground sm:text-sm">{command}</code>
        </div>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? copiedMessage : `Copy ${command}`}
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-[transform,colors] duration-150 hover:text-foreground active:scale-[0.95] motion-reduce:active:scale-100"
      >
        {copied ? (
          <Check className="h-4 w-4 text-accent" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
