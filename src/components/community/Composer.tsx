import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, Heart, Lightbulb, Star, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCreatePost } from "@/lib/services/community";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

const KINDS = [
  { id: "reflection", label: "Reflection", icon: Heart, prompt: "What inspired you today?" },
  { id: "question", label: "Question", icon: HelpCircle, prompt: "What's on your heart? Ask gently." },
  { id: "milestone", label: "Milestone", icon: Star, prompt: "Celebrate a step — small or great." },
  { id: "duʿā", label: "Duʿā request", icon: Lightbulb, prompt: "Invite the community to remember you in duʿā." },
];

function extractTags(text: string): string[] {
  const re = /#([\p{L}0-9_]{2,30})/gu;
  const out = new Set<string>();
  for (const m of text.matchAll(re)) out.add(m[1]);
  return Array.from(out).slice(0, 6);
}

export function Composer() {
  const { profile } = useAuth();
  const [content, setContent] = useState("");
  const [kind, setKind] = useState("reflection");
  const [focused, setFocused] = useState(false);
  const create = useCreatePost();

  const tags = useMemo(() => extractTags(content), [content]);
  const active = KINDS.find((k) => k.id === kind)!;
  const expanded = focused || content.length > 0;
  const charLimit = 600;
  const remaining = charLimit - content.length;

  const submit = async () => {
    const trimmed = content.trim();
    if (!trimmed) return;
    try {
      await create.mutateAsync({ content: trimmed, kind, tags });
      setContent("");
      setFocused(false);
      toast.success("Shared with kindness ✨");
    } catch (e: any) {
      toast.error(e?.message ?? "Could not share — please try again.");
    }
  };

  return (
    <motion.div layout className="glass rounded-3xl p-5">
      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-primary font-display text-sm text-primary-foreground">
          {(profile?.full_name ?? "F")[0]?.toUpperCase()}
        </div>
        <div className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value.slice(0, charLimit))}
            onFocus={() => setFocused(true)}
            rows={expanded ? 4 : 2}
            placeholder={active.prompt}
            className="w-full resize-none rounded-2xl border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-all placeholder:text-muted-foreground/70 focus:border-primary focus:bg-background/60"
          />

          <AnimatePresence>
            {expanded && (
              <motion.div
                layout
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {KINDS.map((k) => {
                    const Icon = k.icon;
                    return (
                      <button
                        key={k.id}
                        onClick={() => setKind(k.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs transition-colors ${
                          kind === k.id
                            ? "bg-gradient-primary text-primary-foreground shadow-glow"
                            : "bg-accent/60 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <Icon className="h-3 w-3" /> {k.label}
                      </button>
                    );
                  })}
                </div>

                {tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tags.map((t) => (
                      <span key={t} className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] text-primary">
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-3 flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Sparkles className="h-3 w-3 text-gold" /> Speak with sincerity
            </div>
            <span className={`ml-auto text-[11px] ${remaining < 50 ? "text-gold" : "text-muted-foreground"}`}>
              {remaining}
            </span>
            <Button size="sm" onClick={submit} disabled={!content.trim() || create.isPending}>
              <Send className="h-4 w-4" /> Share
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
