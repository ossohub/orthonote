import { PostCardSkeleton } from "@/components/PostCardSkeleton";
import { PageShell } from "@/components/layout";

export default function FeedLoading() {
  return (
    <PageShell width="larga">
      <div className="grid min-w-0 grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)] xl:gap-6">
        <div className="min-w-0 space-y-4">
          <div className="ossohub-card h-28 animate-pulse" />
          <div className="ossohub-card h-24 animate-pulse" />
          <div className="ossohub-card h-40 animate-pulse xl:hidden" />
          {Array.from({ length: 4 }).map((_, i) => <PostCardSkeleton key={i} />)}
        </div>
        <div className="hidden min-w-0 space-y-4 xl:block">
          <div className="ossohub-card h-40 animate-pulse" />
          <div className="ossohub-card h-48 animate-pulse" />
        </div>
      </div>
    </PageShell>
  );
}
