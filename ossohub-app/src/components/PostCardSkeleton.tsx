export function PostCardSkeleton() {
  return (
    <div className="ossohub-card min-w-0 animate-pulse p-5">
      <div className="mb-4 flex items-start gap-3">
        <div className="h-10 w-10 shrink-0 rounded-full bg-white/10" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-32 rounded bg-white/10" />
          <div className="h-3 w-24 rounded bg-white/[0.06]" />
        </div>
        <div className="h-6 w-20 rounded-full bg-white/[0.06]" />
      </div>

      <div className="mb-4 space-y-2">
        <div className="h-5 w-3/4 rounded bg-white/10" />
        <div className="h-4 w-full rounded bg-white/[0.06]" />
        <div className="h-4 w-5/6 rounded bg-white/[0.06]" />
      </div>

      <div className="mb-4 flex gap-2">
        <div className="h-6 w-16 rounded-full bg-white/[0.06]" />
        <div className="h-6 w-20 rounded-full bg-white/[0.06]" />
        <div className="h-6 w-14 rounded-full bg-white/[0.06]" />
      </div>

      <div className="flex items-center gap-4 border-t border-[var(--line)] pt-3">
        <div className="h-4 w-16 rounded bg-white/[0.06]" />
        <div className="h-4 w-20 rounded bg-white/[0.06]" />
      </div>
    </div>
  );
}
