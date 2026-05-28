import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  { q: "Is Nūr for beginners or advanced learners?", a: "Both. Nūr meets you where you are with a gentle assessment, then adapts daily." },
  { q: "Who teaches the content?", a: "Every lesson is reviewed by qualified scholars from multiple traditions, with citations always available." },
  { q: "Is the AI Teacher reliable?", a: "Our AI is grounded in verified sources and clearly cites them. For nuanced rulings, it guides you to a human scholar." },
  { q: "Can I use Nūr offline?", a: "Yes — Premium members can download lessons, du'ā, and the Qur'an for fully offline study." },
  { q: "Do you offer student discounts?", a: "Yes. We also offer free Premium to anyone who genuinely cannot afford it — just write to us." },
];

export function FAQ() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">Questions</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">
            Things you might
            <span className="text-gradient-primary italic"> wonder.</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="mt-12 space-y-3">
          {FAQS.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="glass rounded-2xl border-none px-6"
            >
              <AccordionTrigger className="py-5 text-left font-display text-lg hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
