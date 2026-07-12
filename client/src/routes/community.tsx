import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Section } from "@/components/Section";
import { NewsletterForm } from "@/components/NewsletterForm";

const FAQS: { q: string; a: string }[] = [
  {
    q: "How do reservations work? Is this a purchase?",
    a: "A reservation is a conversation, not a transaction. When you submit interest in a piece, we record it, verify availability within that edition, and reach out personally as the piece is being finished. No payment is taken through the website.",
  },
  {
    q: "How large is each edition?",
    a: "Each Mahābhārata Series figure is limited to 108 numbered pieces. Once the edition closes, it stays closed — there are no reissues.",
  },
  {
    q: "What materials do you work in?",
    a: "Cold-cast bronze on a marble base, hand-patinated in the studio. Each piece is inspected, numbered, and delivered in a hand-finished wooden case with a signed certificate of authenticity.",
  },
  {
    q: "Do you ship worldwide?",
    a: "Yes. Insured worldwide delivery is arranged individually for each collector. Timelines are shared during your reservation conversation.",
  },
  {
    q: "What is the next collection?",
    a: "The Rāmāyaṇa Series, followed by a tribute to the golden age of Indian cinema. We announce new work only through the studio letter.",
  },
];

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community — KalpForge" },
      { name: "description", content: "Join the KalpForge studio letter and read frequently asked questions from collectors." },
      { property: "og:title", content: "Community — KalpForge" },
      { property: "og:description", content: "Join the KalpForge studio letter and read frequently asked questions from collectors." },
    ],
  }),
  component: Community,
});

function Community() {
  return (
    <>
      <section className="pt-32 pb-8 text-center">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <p className="eyebrow mb-8">The Community</p>
          <h1 className="font-serif text-5xl md:text-6xl leading-[1.08]">
            A small circle of <em className="text-accent not-italic">unhurried collectors.</em>
          </h1>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-charcoal text-ivory mt-16">
        <div className="mx-auto max-w-4xl px-6 md:px-10 py-24 text-center">
          <p className="eyebrow mb-8" style={{ color: "var(--gold)" }}>The Studio Letter</p>
          <h2 className="font-serif text-4xl md:text-5xl text-ivory leading-[1.1] mb-6">
            The studio, in your inbox. Rarely.
          </h2>
          <p className="text-ivory/70 max-w-xl mx-auto mb-12 leading-relaxed">
            Notes from the workshop, upcoming editions, and the stories behind
            each figure. No offers. No urgency. Just work worth sharing.
          </p>
          <div className="flex justify-center"><NewsletterForm variant="dark" /></div>
        </div>
      </section>

      {/* FAQ */}
      <Section eyebrow="Questions Collectors Ask" title="Frequently asked.">
        <div className="max-w-3xl">
          {FAQS.map((f, i) => <FAQItem key={i} {...f} />)}
        </div>
      </Section>
    </>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-border">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between text-left py-8 group"
      >
        <span className="font-serif text-xl md:text-2xl pr-8 group-hover:text-accent transition-colors">{q}</span>
        <span className="eyebrow text-accent shrink-0">{open ? "—" : "+"}</span>
      </button>
      {open && <p className="pb-8 text-muted-foreground leading-[1.75] max-w-2xl">{a}</p>}
    </div>
  );
}
