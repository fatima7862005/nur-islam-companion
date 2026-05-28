import { motion } from "framer-motion";
import { Users, Lock } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useToggleMembership, useMyMemberships } from "@/lib/services/community";

export function CircleCard({ circle }: { circle: any }) {
  const { data: mine } = useMyMemberships();
  const toggle = useToggleMembership();
  const joined = mine?.has(circle.id);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass group relative overflow-hidden rounded-3xl p-6"
    >
      <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${circle.cover_gradient} opacity-50`} />
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-muted-foreground">
        {circle.is_private && <Lock className="h-3 w-3" />}
        {circle.category}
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
          <Button size="sm" variant={joined ? "outline" : "default"} onClick={() => toggle.mutate(circle.id)}>
            {joined ? "Leave" : "Join"}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
