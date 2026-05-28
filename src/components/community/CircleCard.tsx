import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Lock, Trash2, Loader2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  useToggleMembership,
  useMyMemberships,
  useDeleteCircle,
} from "@/lib/services/community";
import { useAuth } from "@/hooks/useAuth";

export function CircleCard({ circle }: { circle: any }) {
  const { user, hasRole } = useAuth();
  const { data: mine } = useMyMemberships();
  const toggle = useToggleMembership();
  const del = useDeleteCircle();
  const joined = mine?.has(circle.id);
  const [confirming, setConfirming] = useState(false);

  const isOwner = user?.id && circle.owner_id === user.id;
  const isAdmin = hasRole?.("admin");
  const canDelete = isOwner || isAdmin;

  const onDelete = async () => {
    try {
      await del.mutateAsync(circle.id);
      toast.success("Circle deleted");
    } catch (e: any) {
      toast.error(e?.message ?? "Could not delete circle");
    } finally {
      setConfirming(false);
    }
  };

  const onToggle = async () => {
    try {
      const r = await toggle.mutateAsync(circle.id);
      toast.success(r.joined ? "Joined circle" : "Left circle");
    } catch (e: any) {
      toast.error(e?.message ?? "Action failed");
    }
  };

  return (
    <motion.div whileHover={{ y: -4 }} className="glass group relative overflow-hidden rounded-3xl p-6">
      <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${circle.cover_gradient} opacity-50`} />
      <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-wider text-muted-foreground">
        <span className="flex items-center gap-2">
          {circle.is_private && <Lock className="h-3 w-3" />}
          {circle.category}
        </span>
        {canDelete && (
          <button
            onClick={() => setConfirming(true)}
            className="rounded-full p-1.5 text-muted-foreground/70 transition-colors hover:bg-destructive/10 hover:text-destructive"
            aria-label="Delete circle"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      <h3 className="mt-2 font-display text-xl">{circle.title}</h3>
      <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{circle.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Users className="h-3.5 w-3.5" /> {circle.member_count} members
        </span>
        <div className="flex gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link to="/circles/$slug" params={{ slug: circle.slug }}>Open</Link>
          </Button>
          <Button
            size="sm"
            variant={joined ? "outline" : "default"}
            onClick={onToggle}
            disabled={toggle.isPending}
          >
            {toggle.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : joined ? "Leave" : "Join"}
          </Button>
        </div>
      </div>

      {confirming && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-background/70 p-4 backdrop-blur-sm"
          onClick={() => setConfirming(false)}
        >
          <div className="glass w-full max-w-sm rounded-3xl p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl">Delete this circle?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              “{circle.title}” and its membership will be permanently removed. This cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setConfirming(false)} disabled={del.isPending}>Cancel</Button>
              <Button variant="destructive" onClick={onDelete} disabled={del.isPending}>
                {del.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Delete"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
