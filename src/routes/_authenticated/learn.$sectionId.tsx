import { createFileRoute, Link, Outlet, notFound, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, Bookmark, Check, Clock, Headphones, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getSection } from "@/lib/data/learn-journey";
import { useLearnProgress } from "@/hooks/useLearnProgress";

export const Route = createFileRoute("/_authenticated/learn/$sectionId")({
  component: SectionRouteShell,
  notFoundComponent: () => (
    <div className="min-h-[60vh] grid place-items-center text-muted-foreground">Chapter not found.</div>
  ),
  loader: ({ params }) => {
    const section = getSection(params.sectionId);
    if (!section) throw notFound();
    return { section };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.section.title ?? "Chapter"} — Learn | Nūr` },
      { name: "description", content: loaderData?.section.description ?? "Islamic learning chapter" },
    ],
  }),
});

function SectionRouteShell() {
  const { section } = Route.useLoaderData();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return pathname === `/learn/${section.id}` ? <SectionPage /> : <Outlet />;
}

function SectionPage() {
  const { section } = Route.useLoaderData();
  const { isCompleted, isBookmarked, sectionProgress } = useLearnProgress();
  const p = sectionProgress(section.id);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card/40">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
        <Link to="/learn" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to journey
        </Link>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Badge variant="outline" className="border-primary/30 text-primary/90 bg-primary/5">
              Chapter {section.number}
            </Badge>
            <Badge variant="outline">{section.era}</Badge>
            <Badge variant="secondary" className="capitalize">{section.difficulty}</Badge>
          </div>
          <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">{section.title}</h1>
          <p className="mt-1 text-lg italic text-muted-foreground">{section.subtitle}</p>
          <p className="mt-4 text-muted-foreground leading-relaxed">{section.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <Progress value={p.pct} className="h-2 flex-1" />
            <span className="text-xs text-muted-foreground tabular-nums">{p.done}/{p.total} · {p.pct}%</span>
          </div>
        </header>

        <ol className="mt-10 space-y-3">
          {section.lessons.map((lesson: any, idx: number) => {
            const done = isCompleted(section.id, lesson.id);
            const bookmarked = isBookmarked(section.id, lesson.id);
            const prevDone = idx === 0 || isCompleted(section.id, section.lessons[idx - 1].id);
            const locked = !done && !prevDone;

            return (
              <li key={lesson.id}>
                <Link
                  to="/learn/$sectionId/$lessonId"
                  params={{ sectionId: section.id, lessonId: lesson.id }}
                  className="block group"
                >
                  <Card
                    className={`border-border/70 bg-card/60 backdrop-blur transition-all group-hover:border-primary/40 ${
                      done ? "border-primary/30" : ""
                    }`}
                  >
                    <CardContent className="p-4 sm:p-5 flex items-center gap-4">
                      <div
                        className={`h-10 w-10 shrink-0 grid place-items-center rounded-full border ${
                          done
                            ? "bg-primary/15 border-primary/60 text-primary"
                            : locked
                              ? "bg-muted/40 border-border text-muted-foreground"
                              : "bg-card border-primary/30 text-primary"
                        }`}
                      >
                        {done ? <Check className="h-4 w-4" /> : locked ? <Lock className="h-4 w-4" /> : <span className="text-sm font-semibold">{idx + 1}</span>}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          {bookmarked && <Bookmark className="h-3.5 w-3.5 text-primary fill-primary" />}
                          <h3 className="font-medium text-foreground group-hover:text-primary transition-colors truncate">
                            {lesson.title}
                          </h3>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-1">{lesson.intro}</p>
                        <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {lesson.readingMinutes} min</span>
                          <span className="inline-flex items-center gap-1"><Headphones className="h-3 w-3" /> Audio</span>
                          <span>· {lesson.xp} XP</span>
                        </div>
                      </div>

                      <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                        {done ? "Review" : locked ? "Start" : "Open"}
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
