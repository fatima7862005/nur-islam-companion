const QUOTES = [
  { q: "Nūr feels like sitting with a wise, gentle teacher. I finally look forward to learning.", a: "Amina S.", r: "Student, London" },
  { q: "The most peaceful app on my phone. It's the only one I actually open with intention.", a: "Yusuf R.", r: "Engineer, Toronto" },
  { q: "I've tried many Islamic apps. Nothing comes close to this — the design, the warmth, the depth.", a: "Layla M.", r: "Mother of three, Dubai" },
];

export function Testimonials() {
  return (
    <section className="relative py-32">
      <div className="pattern-geometric absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">Loved by seekers</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl">
            Quiet moments,
            <br /> <span className="text-gradient-primary italic">lasting change.</span>
          </h2>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {QUOTES.map((t, i) => (
            <figure
              key={i}
              className="glass-strong rounded-3xl p-8 shadow-soft"
            >
              <svg viewBox="0 0 24 24" className="h-8 w-8 text-gold" fill="currentColor">
                <path d="M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v1a3 3 0 0 1-3 3v2a5 5 0 0 0 5-5V9a2 2 0 0 0 0-2zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v1a3 3 0 0 1-3 3v2a5 5 0 0 0 5-5V9a2 2 0 0 0 0-2z" />
              </svg>
              <blockquote className="mt-6 font-display text-xl leading-snug">
                "{t.q}"
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <p className="text-sm font-semibold">{t.a}</p>
                <p className="text-xs text-muted-foreground">{t.r}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
