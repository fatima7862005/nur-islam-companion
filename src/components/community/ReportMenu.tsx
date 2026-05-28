import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flag, ShieldOff, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReport, useToggleBlock } from "@/lib/services/community";
import { toast } from "sonner";

const REASONS = [
  "Disrespectful or unkind",
  "Misinformation",
  "Spam or self-promotion",
  "Inappropriate content",
  "Other",
];

interface Props {
  postId?: string;
  commentId?: string;
  authorId?: string;
  onClose: () => void;
}

export function ReportMenu({ postId, commentId, authorId, onClose }: Props) {
  const [reason, setReason] = useState<string>(REASONS[0]);
  const [detail, setDetail] = useState("");
  const report = useReport();
  const block = useToggleBlock();

  const submit = async () => {
    await report.mutateAsync({ postId, commentId, reason, detail });
    toast.success("Reported — our team will review with care.");
    onClose();
  };

  const doBlock = async () => {
    if (!authorId) return;
    await block.mutateAsync(authorId);
    toast.success("You won't see this person's posts.");
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-4 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="glass relative w-full max-w-md rounded-3xl p-6"
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={onClose} className="absolute right-4 top-4 text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold">
            <Flag className="h-3.5 w-3.5" /> Report respectfully
          </div>
          <h3 className="mt-2 font-display text-2xl">Help us keep Nūr peaceful</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            We review every report quietly. Your name is not shared with the author.
          </p>

          <div className="mt-5 space-y-2">
            {REASONS.map((r) => (
              <label key={r} className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-2.5 text-sm transition-colors ${reason === r ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}>
                <input type="radio" name="reason" checked={reason === r} onChange={() => setReason(r)} className="accent-primary" />
                {r}
              </label>
            ))}
          </div>

          <textarea
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder="Anything else we should know? (optional)"
            rows={2}
            className="mt-3 w-full resize-none rounded-2xl border border-border bg-background/50 px-4 py-2.5 text-sm outline-none focus:border-primary"
          />

          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
            {authorId && (
              <Button variant="ghost" size="sm" onClick={doBlock} className="text-muted-foreground">
                <ShieldOff className="h-4 w-4" /> Block this person
              </Button>
            )}
            <div className="flex-1" />
            <Button variant="outline" size="sm" onClick={onClose}>Cancel</Button>
            <Button size="sm" onClick={submit}>Submit report</Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
