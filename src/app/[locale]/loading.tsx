import { SkeletonCard } from '@/shared/ui/skeleton-card';

export default function LocaleLoading() {
  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-14 sm:px-6">
      <div className="h-8 w-64 rounded-lg bg-muted animate-pulse motion-reduce:animate-none" />
      <div className="grid gap-5 md:grid-cols-3">
        <SkeletonCard rows={3} />
        <SkeletonCard rows={3} />
        <SkeletonCard rows={3} />
      </div>
    </main>
  );
}
