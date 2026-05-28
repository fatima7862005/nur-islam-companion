import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Hero } from "@/components/landing/Hero";
import { Mission } from "@/components/landing/Mission";
import { Journey } from "@/components/landing/Journey";
import { Features } from "@/components/landing/Features";
import { Testimonials } from "@/components/landing/Testimonials";
import { Pricing } from "@/components/landing/Pricing";
import { FAQ } from "@/components/landing/FAQ";
import { CTA } from "@/components/landing/CTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nūr — Learn Islam beautifully, step by step" },
      { name: "description", content: "A peaceful, modern Islamic learning companion. Lessons, prayer, AI teacher, and community — designed for the heart." },
      { property: "og:title", content: "Nūr — Learn Islam beautifully, step by step" },
      { property: "og:description", content: "A peaceful, modern Islamic learning companion." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <Hero />
      <Mission />
      <Journey />
      <Features />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
    </SiteLayout>
  );
}
