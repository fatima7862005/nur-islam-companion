import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { BookOpen, Heart, Moon, Sparkles, Compass, ArrowRight, RefreshCw } from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import {
  getAiRecommendations,
  type AiRecommendation,
} from "@/lib/api/recommendations.functions";
import { useCreateConversation, insertMessage } from "@/lib/services/ai-chat";

const ICONS = {
  book: BookOpen,
  heart: Heart,
  moon: Moon,
  sparkles: Sparkles,
  compass: Compass,
} as const;

export function AiRecommendations() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const createConv = useCreateConversation();
  const [opening, setOpening] = useState<string | null>(null);

  const level = (profile?.learning_level as
    | "beginner"
    | "intermediate"
    | "advanced"
    | undefined) ?? "beginner";
  const goals = (profile?.goals ?? []) as string[];

  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["ai_recommendations", level, goals.join(",")],
    enabled: !!user,
    staleTime: 1000 * 60 * 30,
    queryFn: () =>
      getAiRecommendations({ data: { level, goals, recentTopics: [] } }),
  });

  async function openRecommendation(rec: AiRecommendation) {
    if (!user) return;
    setOpening(rec.title);
    try {
      const conv = await createConv.mutateAsync(rec.title);
      await insertMessage({
        conversationId: conv.id,
        userId: user.id,
        role: "user",
        content: rec.prompt,
      });
      navigate({
        to: "/ai-teacher/$conversationId",
        params: { conversationId: conv.id },
        search: { autosend: 1 },
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not open recommendation.");
    } finally {
      setOpening(null);
    }
  }

  const recommendations = data?.recommendations ?? [];

  return (
    <section className="mt-6">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-primary">For you</p>
          <h2 className="mt-1 font-display text-2xl">AI-curated next steps</h2>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => refetch()}
          disabled={isFetching}
          className="text-muted-foreground"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading
          ? Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-44 rounded-3xl" />
            ))
          : recommendations.map((rec, i) => {
              const Icon = ICONS[rec.icon] ?? Sparkles;
              const loading = opening === rec.title;
              return (
                <motion.button
                  key={`${rec.title}-${i}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05, ease: "easeOut" }}
                  onClick={() => openRecommendation(rec)}
                  disabled={loading}
                  className="glass group relative overflow-hidden rounded-3xl p-5 text-left transition-all hover:-translate-y-0.5 hover:shadow-elegant disabled:opacity-70"
                >
                  <div className="absolute inset-0 bg-gradient-primary opacity-0 transition-opacity group-hover:opacity-[0.05]" />
                  <div className="relative">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg leading-snug">{rec.title}</h3>
                    {rec.why && (
                      <p className="mt-1.5 text-sm text-muted-foreground">{rec.why}</p>
                    )}
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                      {loading ? "Opening…" : "Start with AI"}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </motion.button>
              );
            })}
      </div>
    </section>
  );
}
