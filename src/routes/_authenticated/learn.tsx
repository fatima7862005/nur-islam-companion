import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/learn")({
  component: LearnPage,
});

function LearnPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-6">
      <div className="max-w-md text-center space-y-3">
        <h1 className="text-2xl font-semibold text-foreground">Learn</h1>
        <p className="text-sm text-muted-foreground">
          This section is being rebuilt. Check back soon.
        </p>
      </div>
    </div>
  );
}
