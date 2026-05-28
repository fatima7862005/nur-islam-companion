import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Bookmark, Share2, Pin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useToggleReaction, useToggleSave, useAddComment, useComments, useProfileById } from "@/lib/services/community";
import { Skeleton } from "@/components/ui/skeleton";

interface Props {
  post: any;
  liked?: boolean;
  saved?: boolean;
}

export function PostCard({ post, liked, saved }: Props) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const reactM = useToggleReaction();
  const saveM = useToggleSave();
  const addC = useAddComment();
  const { data: comments } = useComments(open ? post.id : undefined);
  const { data: author } = useProfileById(post.user_id);

  const initial = (author?.full_name ?? author?.username ?? "F")[0]?.toUpperCase();

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass relative overflow-hidden rounded-3xl p-6"
    >
      {post.pinned && (
        <div className="mb-3 flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-gold">
          <Pin className="h-3 w-3" /> Pinned reflection
        </div>
      )}
      <header className="flex items-center gap-3">
        <Link to="/u/$userId" params={{ userId: post.user_id }} className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary font-display text-sm text-primary-foreground">
          {initial}
        </Link>
        <div className="min-w-0 flex-1">
          <Link to="/u/$userId" params={{ userId: post.user_id }} className="block truncate text-sm font-medium hover:text-primary">
            {author?.full_name ?? author?.username ?? "A seeker"}
          </Link>
          <p className="text-[11px] text-muted-foreground">{new Date(post.created_at).toLocaleString()}</p>
        </div>
        {post.kind && post.kind !== "reflection" && (
          <span className="rounded-full bg-accent/60 px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted-foreground">
            {post.kind}
          </span>
        )}
      </header>

      <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">{post.content}</p>

      {post.tags?.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {post.tags.map((t: string) => (
            <span key={t} className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] text-primary">#{t}</span>
          ))}
        </div>
      )}

      <footer className="mt-4 flex items-center gap-1 text-muted-foreground">
        <Button variant="ghost" size="sm" onClick={() => reactM.mutate({ postId: post.id })} className={liked ? "text-primary" : ""}>
          <Heart className={`h-4 w-4 ${liked ? "fill-primary" : ""}`} />
          <span className="ml-1 text-xs">{post.reaction_count ?? 0}</span>
        </Button>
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

      {open && (
        <div className="mt-4 space-y-3 border-t border-border pt-4">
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
              onClick={() => { addC.mutate({ postId: post.id, content: draft.trim() }); setDraft(""); }}
            >
              <Sparkles className="h-4 w-4" /> Send
            </Button>
          </div>
        </div>
      )}
    </motion.article>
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
