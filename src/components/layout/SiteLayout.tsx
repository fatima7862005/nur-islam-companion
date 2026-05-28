import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export function PlaceholderPage({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <SiteLayout>
      <section className="bg-hero relative overflow-hidden pt-44 pb-32">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold animate-fade-up">
            {eyebrow}
          </p>
          <h1
            className="mt-6 font-display text-5xl sm:text-7xl animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            {title}
          </h1>
          <p
            className="mx-auto mt-8 max-w-xl text-lg text-muted-foreground animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            {description}
          </p>
          <div
            className="glass-strong mx-auto mt-16 max-w-xl rounded-3xl p-8 shadow-soft animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <p className="font-display text-2xl text-gradient-primary">Coming soon</p>
            <p className="mt-2 text-sm text-muted-foreground">
              This experience is being thoughtfully crafted. We're building it with the same care
              we hope you'll feel when you use it.
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
