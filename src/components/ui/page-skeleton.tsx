import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface PageSkeletonProps {
  /** Number of card rows to render. Defaults to 3. */
  rows?: number;
  /** Show a header block at the top. */
  withHeader?: boolean;
  className?: string;
}

/**
 * Calm, premium loading placeholder used while route data is hydrating.
 * Designed to feel peaceful rather than busy.
 */
export function PageSkeleton({ rows = 3, withHeader = true, className }: PageSkeletonProps) {
  return (
    <div className={cn("mx-auto w-full max-w-5xl space-y-6 px-4 py-8 animate-fade-in", className)}>
      {withHeader ? (
        <div className="space-y-3">
          <Skeleton className="h-7 w-2/3 max-w-sm rounded-lg" />
          <Skeleton className="h-4 w-1/2 max-w-xs rounded-md" />
        </div>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: rows * 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-border/60 bg-card/40 p-5 space-y-3"
          >
            <Skeleton className="h-5 w-3/4 rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-5/6 rounded-md" />
            <Skeleton className="h-9 w-28 rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  );
}
