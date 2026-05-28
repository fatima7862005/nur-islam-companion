const STEPS = [
  { n: "01", t: "Start where you are", d: "A gentle assessment shapes a journey just for you — no shame, no rush." },
  { n: "02", t: "Learn a little, daily", d: "Five quiet minutes. A verse, a meaning, a moment of remembrance." },
  { n: "03", t: "Practice with presence", d: "Habits, prayers, and reflections that move from screen to soul." },
  { n: "04", t: "Walk with others", d: "Circles, mentors, and a community that grows with you." },
];

export function Journey() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">The Journey</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl">
            A path that meets you
            <span className="text-gradient-primary italic"> where you are.</span>
          </h2>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="glass relative rounded-3xl p-8 transition-all hover:-translate-y-1 hover:shadow-soft"
            >
              <p className="font-display text-5xl text-gradient-gold">{s.n}</p>
              <h3 className="mt-4 font-display text-2xl">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
