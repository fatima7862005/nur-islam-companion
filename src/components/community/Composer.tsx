import { useState } from "react";
import { Sparkles, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCreatePost } from "@/lib/services/community";
import { useAuth } from "@/hooks/useAuth";

const KINDS = [
  { id: "reflection", label: "Reflection" },
  { id: "question", label: "Question" },
  { id: "milestone", label: "Milestone" },
  { id: "duʿā", label: "Duʿā request" },
];

export function Composer() {
  const { profile } = useAuth();
  const [content, setContent] = useState("");
  const [kind, setKind] = useState("reflection");
  const create = useCreatePost();

  const submit = async () => {
    if (!content.trim()) return;
    await create.mutateAsync({ content: content.trim(), kind });
    setContent("");
  };

  return (
    <div className="glass rounded-3xl p-5">
      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary font-display text-sm text-primary-foreground">
          {(profile?.full_name ?? "F")[0]?.toUpperCase()}
        </div>
        <div className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={3}
            placeholder="Share a reflection, question, or milestone…"
            className="w-full resize-none rounded-2xl border border-border bg-background/40 px-4 py-3 text-sm outline-none placeholder:text-muted-foreground/70 focus:border-primary"
          />
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {KINDS.map((k) => (
              <button
                key={k.id}
                onClick={() => setKind(k.id)}
                className={`rounded-full px-3 py-1 text-xs transition-colors ${
                  kind === k.id ? "bg-gradient-primary text-primary-foreground shadow-glow" : "bg-accent/60 text-muted-foreground hover:text-foreground"
                }`}
              >
                {k.label}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2 text-[11px] text-muted-foreground">
              <Sparkles className="h-3 w-3 text-gold" /> Speak with sincerity
            </div>
            <Button size="sm" onClick={submit} disabled={!content.trim() || create.isPending}>
              <Send className="h-4 w-4" /> Share
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
