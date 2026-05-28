import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-primary p-12 text-center shadow-glow sm:p-20">
          <div aria-hidden className="pattern-geometric absolute inset-0 opacity-20" />
          <div className="relative">
            <h2 className="font-display text-4xl text-primary-foreground sm:text-6xl">
              Your quietest five
              <br />
              minutes <span className="italic text-gradient-gold">await.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-primary-foreground/80">
              Join thousands walking the path with Nūr. Begin today — free, gently, on your terms.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/signup">
                <Button variant="gold" size="xl" className="group">
                  Begin your journey
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
