'use client';

import * as React from 'react';
import { MotionConfig } from 'motion/react';
import { Toaster } from 'sonner';
import { useUiStore } from '@/shared/stores/ui.store';

export function AppProviders({ children }: { readonly children: React.ReactNode }) {
  const theme = useUiStore((state) => state.theme);

  React.useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
  }, [theme]);

  return (
    <MotionConfig reducedMotion="user">
      {children}
      <Toaster
        theme={theme}
        position="bottom-right"
        toastOptions={{
          classNames: {
            toast: 'border border-border bg-card text-foreground shadow-lg',
          },
        }}
      />
    </MotionConfig>
  );
}
