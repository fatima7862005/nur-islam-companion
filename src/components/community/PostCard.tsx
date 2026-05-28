import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Bookmark, Share2, Pin, Sparkles, MoreHorizontal, Smile, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  useToggleReaction,
  useToggleSave,
  useAddComment,
  useComments,
  useProfileById,
  useReactionSummary,
  useMyReactions,
  useDeletePost,
  REACTION_TYPES,
  type ReactionId,
} from "@/lib/services/community";
import { Skeleton } from "@/components/ui/skeleton";
import { ReportMenu } from "./ReportMenu";
import { useAuth } from "@/hooks/useAuth";

interface Props {
  post: any;
  liked?: boolean;
  saved?: boolean;
}

function renderRich(text: string) {
  const parts = text.split(/(#[\p{L}0-9_]+)/gu);
  return parts.map((p, i) =>
    p.startsWith("#") ? (
      <Link key={i} to="/community/trending" search={{ tag: p.slice(1) } as any} className="text-primary hover:underline">
        {p}
      </Link>
    ) : (
      <span key={i}>{p}</span>
    ),
  );
}

export function PostCard({ post, saved }: Props) {
  const { user, hasRole } = useAuth();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [reactOpen, setReactOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const reactM = useToggleReaction();
  const saveM = useToggleSave();
  const addC = useAddComment();
  const delM = useDeletePost();
  const { data: comments } = useComments(open ? post.id : undefined);
  const { data: author } = useProfileById(post.user_id);
  const { data: summary } = useReactionSummary([post.id]);
  const { data: mine } = useMyReactions([post.id]);

  const canDelete = user?.id === post.user_id || hasRole?.("admin");

  const onDelete = async () => {
    try {
      await delM.mutateAsync(post.id);
      toast.success("Post removed");
    } catch (e: any) {
      toast.error(e?.message ?? "Could not delete post");
    } finally {
      setConfirmDelete(false);
    }
  };

  const initial = (author?.full_name ?? author?.username ?? "F")[0]?.toUpperCase();
  const counts = summary?.[post.id] ?? {};
  const myReactions = new Set((mine ?? []).map((m: any) => m.reaction as string));
  const total = Object.values(counts).reduce((a: number, b) => a + (b as number), 0) || post.reaction_count || 0;
  const topThree = REACTION_TYPES.filter((r) => counts[r.id]).slice(0, 3);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="glass relative overflow-hidden rounded-3xl p-6"
      >
        {post.pinned && (
          <div className="mb-3 flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-gold">
            <Pin className="h-3 w-3" /> Pinned reflection
          </div>
        )}
        <header className="flex items-center gap-3">
          <Link
            to="/u/$userId"
            params={{ userId: post.user_id }}
            className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary font-display text-sm text-primary-foreground"
          >
            {initial}
          </Link>
          <div className="min-w-0 flex-1">
            <Link
              to="/u/$userId"
              params={{ userId: post.user_id }}
              className="block truncate text-sm font-medium hover:text-primary"
            >
              {author?.full_name ?? author?.username ?? "A seeker"}
            </Link>
            <p className="text-[11px] text-muted-foreground">{new Date(post.created_at).toLocaleString()}</p>
          </div>
          {post.kind && post.kind !== "reflection" && (
            <span className="rounded-full bg-accent/60 px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted-foreground">
              {post.kind}
            </span>
          )}
          <div className="relative">
            <Button variant="ghost" size="sm" onClick={() => setMenuOpen((o) => !o)}>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
            {menuOpen && (
              <div
                className="glass absolute right-0 top-9 z-20 w-40 rounded-2xl p-1 text-sm shadow-elegant"
                onMouseLeave={() => setMenuOpen(false)}
              >
                <button
                  onClick={() => { setMenuOpen(false); setReportOpen(true); }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                >
                  Report respectfully
                </button>
                <button
                  onClick={() => { setMenuOpen(false); navigator.clipboard.writeText(post.content).catch(() => {}); }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                >
                  Copy text
                </button>
                {canDelete && (
                  <button
                    onClick={() => { setMenuOpen(false); setConfirmDelete(true); }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete post
                  </button>
                )}
              </div>
            )}
          </div>
        </header>

        <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">{renderRich(post.content)}</p>

        {post.tags?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {post.tags.map((t: string) => (
              <Link
                key={t}
                to="/community/trending"
                search={{ tag: t } as any}
                className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] text-primary hover:bg-primary/20"
              >
                #{t}
              </Link>
            ))}
          </div>
        )}

        {topThree.length > 0 && (
          <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <div className="flex -space-x-1.5">
              {topThree.map((r) => (
                <span key={r.id} className="grid h-6 w-6 place-items-center rounded-full border border-border bg-background text-sm">
                  {r.emoji}
                </span>
              ))}
            </div>
            <span>{total} {total === 1 ? "reaction" : "reactions"}</span>
          </div>
        )}

        <footer className="mt-4 flex items-center gap-1 text-muted-foreground">
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onMouseEnter={() => setReactOpen(true)}
              onMouseLeave={() => setReactOpen(false)}
              onClick={() => reactM.mutate({ postId: post.id, reaction: "helpful" })}
              className={myReactions.size > 0 ? "text-primary" : ""}
            >
              <Smile className="h-4 w-4" />
              <span className="ml-1 text-xs">React</span>
            </Button>
            <AnimatePresence>
              {reactOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  onMouseEnter={() => setReactOpen(true)}
                  onMouseLeave={() => setReactOpen(false)}
                  className="glass absolute -top-14 left-0 z-30 flex gap-1 rounded-full p-1.5 shadow-elegant"
                >
                  {REACTION_TYPES.map((r) => {
                    const on = myReactions.has(r.id);
                    return (
                      <button
                        key={r.id}
                        title={r.label}
                        onClick={() => reactM.mutate({ postId: post.id, reaction: r.id as ReactionId })}
                        className={`group/r grid h-9 w-9 place-items-center rounded-full text-lg transition-transform hover:scale-125 ${on ? "bg-primary/10" : ""}`}
                      >
                        {r.emoji}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Button variant="ghost" size="sm" onClick={() => setOpen((o) => !o)}>
            <MessageCircle className="h-4 w-4" />
            <span className="ml-1 text-xs">{post.reply_count ?? 0}</span>
          </Button>
          <Button variant="ghost" size="sm" onClick={() => saveM.mutate(post.id)} className={saved ? "text-gold" : ""}>
            <Bookmark className={`h-4 w-4 ${saved ? "fill-gold" : ""}`} />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => navigator.share?.({ text: post.content }).catch(() => {})}>
            <Share2 className="h-4 w-4" />
          </Button>
        </footer>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 space-y-3 overflow-hidden border-t border-border pt-4"
            >
              {!comments ? (
                <Skeleton className="h-12 rounded-lg" />
              ) : comments.length === 0 ? (
                <p className="text-xs text-muted-foreground">Be the first to reflect on this.</p>
              ) : (
                comments.map((c) => <CommentRow key={c.id} comment={c} />)
              )}
              <div className="flex gap-2">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Share a kind reflection…"
                  className="flex-1 rounded-xl border border-border bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary"
                />
                <Button
                  size="sm"
                  disabled={!draft.trim()}
                  onClick={() => {
                    addC.mutate({ postId: post.id, content: draft.trim() });
                    setDraft("");
                  }}
                >
                  <Sparkles className="h-4 w-4" /> Send
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>

      {reportOpen && (
        <ReportMenu
          postId={post.id}
          authorId={post.user_id}
          onClose={() => setReportOpen(false)}
        />
      )}

      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-background/70 p-4 backdrop-blur-sm"
          onClick={() => setConfirmDelete(false)}
        >
          <div className="glass w-full max-w-sm rounded-3xl p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl">Delete this post?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              This reflection will be permanently removed. This cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setConfirmDelete(false)} disabled={delM.isPending}>Cancel</Button>
              <Button variant="destructive" onClick={onDelete} disabled={delM.isPending}>
                {delM.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Delete"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function CommentRow({ comment }: { comment: any }) {
  const { data: author } = useProfileById(comment.user_id);
  return (
    <div className="flex gap-3">
      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-xs">
        {(author?.full_name ?? "F")[0]?.toUpperCase()}
      </div>
      <div className="flex-1 rounded-2xl bg-accent/40 px-3 py-2">
        <p className="text-xs font-medium">{author?.full_name ?? "Friend"}</p>
        <p className="text-sm">{comment.content}</p>
      </div>
    </div>
  );
}
