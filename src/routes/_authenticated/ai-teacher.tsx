import { createFileRoute, useNavigate, Link, Outlet, useMatchRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Sparkles, BookOpen, Heart, Moon, Compass, Sun,
  ArrowRight, Send, Bookmark, Trash2, MessageCircle, Mic, Shield,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import {
  useConversations, useCreateConversation, useDeleteConversation,
  useToggleConversationBookmark, insertMessage,
} from "@/lib/services/ai-chat";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { AiUsageMeter } from "@/components/premium/AiUsageMeter";
import {
  AI_FREE_DAILY_LIMIT,
  useAiUsageToday,
  useIsPremium,
} from "@/lib/services/premium";

export const Route = createFileRoute("/_authenticated/ai-teacher")({
  head: () => ({
    meta: [
      { title: "AI Teacher — Nūr" },
      { name: "description", content: "A calm, patient AI companion for Islamic learning." },
    ],
  }),
  component: AiTeacherHome,
});

// --- Prompt categories shown on the home screen ---
const CATEGORIES = [
  { id: "quran", icon: BookOpen, label: "Qur'an", hint: "Verses, tafsir, reflection" },
  { id: "salah", icon: Moon, label: "Salah", hint: "Improve & understand prayer" },
  { id: "habits", icon: Sun, label: "Habits", hint: "Build consistent practice" },
  { id: "faith", icon: Heart, label: "Faith", hint: "Emotional & spiritual growth" },
  { id: "seerah", icon: Compass, label: "Seerah", hint: "The Prophet's ﷺ life" },
  { id: "fiqh", icon: Sparkles, label: "Basics", hint: "Beginner-friendly Islam" },
] as const;

const PROMPTS_BY_LEVEL: Record<string, string[]> = {
  beginner: [
    "Teach me the basics of Islam in simple language.",
    "How do I pray Salah step by step?",
    "What are the five pillars of Islam?",
    "Help me build a small daily Islamic habit.",
  ],
  intermediate: [
    "Explain the verse: 'Indeed with hardship comes ease.'",
    "How can I improve my khushūʿ in Salah?",
    "What is the meaning of patience (ṣabr) in Islam?",
    "Give me a short dhikr routine for after Fajr.",
  ],
  advanced: [
    "Explain the asbāb al-nuzūl of Surah Al-Kahf briefly.",
    "What are the main differences among the four madhāhib on wudū?",
    "Reflect on Tawakkul vs. taking the means.",
    "Outline a 30-day Qur'an reflection plan.",
  ],
};

function getLevelPrompts(level?: string | null): string[] {
  if (level && PROMPTS_BY_LEVEL[level]) return PROMPTS_BY_LEVEL[level];
  return PROMPTS_BY_LEVEL.beginner;
}

function AiTeacherHome() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const matchRoute = useMatchRoute();
  const { data: conversations } = useConversations();
  const createConv = useCreateConversation();
  const toggleBookmark = useToggleConversationBookmark();
  const deleteConv = useDeleteConversation();
  const [input, setInput] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const prompts = useMemo(
    () => getLevelPrompts(profile?.learning_level),
    [profile?.learning_level],
  );

  const recent = (conversations ?? []).slice(0, 6);
  const bookmarked = (conversations ?? []).filter((c) => c.bookmarked).slice(0, 4);

  if (matchRoute({ to: "/ai-teacher/$conversationId", fuzzy: true })) {
    return <Outlet />;
  }

  const isPremium = useIsPremium();
  const { data: aiUsedToday = 0 } = useAiUsageToday();
  const aiExhausted = !isPremium && aiUsedToday >= AI_FREE_DAILY_LIMIT;

  async function startConversation(seedText: string) {
    if (!user) return;
    const trimmed = seedText.trim();
    if (!trimmed) return;
    if (aiExhausted) {
      toast("You've reached today's free questions.", {
        description: "Upgrade to Premium for unlimited AI Teacher.",
        action: { label: "Upgrade", onClick: () => navigate({ to: "/premium" }) },
      });
      return;
    }
    setSubmitting(true);
    try {
      const title = trimmed.length > 60 ? trimmed.slice(0, 60) + "…" : trimmed;
      const conv = await createConv.mutateAsync(title);
      // Seed the first user message so the thread loads naturally.
      await insertMessage({
        conversationId: conv.id,
        userId: user.id,
        role: "user",
        content: trimmed,
      });
      navigate({
        to: "/ai-teacher/$conversationId",
        params: { conversationId: conv.id },
        search: { autosend: 1 },
      });
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Could not start the conversation.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative min-h-screen">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-hero opacity-60" />

      <div className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-16">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          <div className="mx-auto mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-primary shadow-glow">
            <Sparkles className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="font-serif text-4xl tracking-tight text-foreground sm:text-5xl">
            Ask. Reflect. Grow.
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-balance text-base text-muted-foreground sm:text-lg">
            A calm AI companion for your Islamic journey — gentle, well-read, and always respectful of the tradition.
          </p>
        </motion.div>

        {/* Composer */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="mx-auto mt-8 max-w-2xl"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void startConversation(input);
            }}
            className="group relative rounded-3xl border border-border bg-card/80 p-2 shadow-elegant backdrop-blur-xl transition-all focus-within:border-primary/40 focus-within:shadow-glow"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything — a verse, a habit, a question of the heart…"
              rows={2}
              className="block w-full resize-none rounded-2xl bg-transparent px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void startConversation(input);
                }
              }}
            />
            <div className="flex items-center justify-between gap-2 px-2 pb-1">
              <button
                type="button"
                title="Voice mode (coming soon)"
                onClick={() => toast("Voice mode is coming soon.", { description: "We're crafting it with care." })}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition hover:bg-accent hover:text-foreground"
              >
                <Mic className="h-4 w-4" />
              </button>
              <Button
                type="submit"
                size="sm"
                disabled={!input.trim() || submitting}
                className="rounded-full px-4"
              >
                <Send className="h-3.5 w-3.5" />
                Send
              </Button>
            </div>
          </form>

          {/* Safety note */}
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
            <Shield className="h-3 w-3" />
            Educational guidance — for rulings, please consult a qualified scholar.
          </p>

          <div className="mt-5">
            <AiUsageMeter />
          </div>
        </motion.div>



        {/* Suggested prompts */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mt-12"
        >
          <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Suggested for you
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {prompts.map((p, i) => (
              <motion.button
                key={p}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
                whileHover={{ y: -2 }}
                onClick={() => startConversation(p)}
                disabled={submitting}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card/60 p-4 text-left text-sm text-foreground backdrop-blur-xl transition hover:border-primary/40 hover:bg-card hover:shadow-glow disabled:opacity-60"
              >
                <span>{p}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Categories */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="mt-10"
        >
          <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Explore
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORIES.map((c, i) => (
              <motion.button
                key={c.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * i }}
                whileHover={{ y: -3 }}
                onClick={() =>
                  startConversation(`Teach me something meaningful about ${c.label.toLowerCase()}.`)
                }
                disabled={submitting}
                className="group flex flex-col items-start gap-2 rounded-2xl border border-border bg-card/50 p-4 text-left backdrop-blur-xl transition hover:border-primary/40 hover:shadow-glow"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                  <c.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{c.label}</p>
                  <p className="text-xs text-muted-foreground">{c.hint}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Bookmarked */}
        {bookmarked.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
            className="mt-12"
          >
            <h2 className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-muted-foreground">
              <Bookmark className="h-3.5 w-3.5 text-gold" /> Saved
            </h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {bookmarked.map((c) => (
                <Link
                  key={c.id}
                  to="/ai-teacher/$conversationId"
                  params={{ conversationId: c.id }}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-gold/30 bg-card/60 p-4 text-sm backdrop-blur-xl transition hover:border-gold hover:shadow-glow"
                >
                  <span className="truncate text-foreground">{c.title}</span>
                  <Bookmark className="h-4 w-4 shrink-0 text-gold" />
                </Link>
              ))}
            </div>
          </motion.section>
        )}

        {/* Recent conversations */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          className="mt-12 pb-12"
        >
          <h2 className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            <MessageCircle className="h-3.5 w-3.5" /> Recent conversations
          </h2>
          {recent.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card/30 p-8 text-center text-sm text-muted-foreground">
              Your conversations with the AI teacher will appear here.
            </div>
          ) : (
            <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card/50 backdrop-blur-xl">
              {recent.map((c) => (
                <li key={c.id} className="group flex items-center gap-2 px-4 py-3">
                  <Link
                    to="/ai-teacher/$conversationId"
                    params={{ conversationId: c.id }}
                    className="min-w-0 flex-1"
                  >
                    <p className="truncate text-sm font-medium text-foreground group-hover:text-primary">
                      {c.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {new Date(c.updated_at).toLocaleString()}
                    </p>
                  </Link>
                  <button
                    title={c.bookmarked ? "Remove bookmark" : "Save"}
                    onClick={() => toggleBookmark.mutate({ id: c.id, bookmarked: !c.bookmarked })}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition hover:bg-accent hover:text-gold"
                  >
                    <Bookmark
                      className={`h-4 w-4 ${c.bookmarked ? "fill-gold text-gold" : ""}`}
                    />
                  </button>
                  <button
                    title="Delete"
                    onClick={() => {
                      if (confirm("Delete this conversation?")) deleteConv.mutate(c.id);
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </motion.section>
      </div>
    </div>
  );
}
