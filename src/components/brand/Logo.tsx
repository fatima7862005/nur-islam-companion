import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`group inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary shadow-glow transition-transform group-hover:scale-105">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M16 4a8 8 0 1 0 4 14.93A9 9 0 0 1 16 4Z" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="19" cy="7" r="0.9" fill="currentColor" />
        </svg>
      </span>
      <span className="font-display text-2xl font-semibold tracking-tight">
        Nūr
      </span>
    </Link>
  );
}
