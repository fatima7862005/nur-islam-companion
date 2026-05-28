import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/brand/Logo";

const COLS = [
  {
    title: "Product",
    links: [
      { to: "/learn", label: "Learn" },
      { to: "/ai-teacher", label: "AI Teacher" },
      { to: "/prayer", label: "Prayer Tracker" },
      { to: "/community", label: "Community" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/", label: "Mission" },
      { to: "/pricing", label: "Pricing" },
      { to: "/", label: "About" },
      { to: "/", label: "Careers" },
    ],
  },
  {
    title: "Support",
    links: [
      { to: "/", label: "Help Center" },
      { to: "/", label: "Contact" },
      { to: "/", label: "Privacy" },
      { to: "/", label: "Terms" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border bg-secondary/30">
      <div className="pattern-geometric absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A peaceful, modern path to learning Islam — beautifully, step by step.
              Designed for the soul, built for today.
            </p>
            <p className="mt-6 font-display text-lg text-gradient-gold">
              نُور
            </p>
          </div>
          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-sm font-semibold text-foreground">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l, i) => (
                  <li key={i}>
                    <Link to={l.to} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Nūr. Crafted with intention.
          </p>
          <p className="text-xs text-muted-foreground">
            “And He it is who sends down rain after they had despaired.” — Qur'an 42:28
          </p>
        </div>
      </div>
    </footer>
  );
}
