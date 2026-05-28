export function OrnamentDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 my-6 ${className}`} aria-hidden>
      <span className="h-px w-16 bg-gradient-to-r from-transparent via-primary/40 to-primary/40" />
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary/70">
        <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="currentColor" opacity="0.6" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent via-primary/40 to-primary/40" />
    </div>
  );
}
