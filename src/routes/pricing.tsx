import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Pricing } from "@/components/landing/Pricing";
import { FAQ } from "@/components/landing/FAQ";

export const Route = createFileRoute("/pricing")({
  head: () => ({ meta: [{ title: "Pricing — Nūr" }, { name: "description", content: "Simple, honest, barakah-filled pricing." }] }),
  component: () => (
    <SiteLayout>
      <div className="bg-hero pt-32">
        <Pricing />
      </div>
      <FAQ />
    </SiteLayout>
  ),
});
