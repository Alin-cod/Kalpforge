import { createFileRoute } from "@tanstack/react-router";
import { Section, GoldRule } from "@/components/Section";
import craftImg from "@/assets/craft-modern.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — KalpForge Studio" },
      { name: "description", content: "Our story, our vision, and the craftsmanship behind every KalpForge collectible." },
      { property: "og:title", content: "About — KalpForge Studio" },
      { property: "og:description", content: "Our story, our vision, and the craftsmanship behind every KalpForge collectible." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="pt-32 pb-16">
        <div className="mx-auto max-w-4xl px-6 md:px-10 text-center">
          <p className="eyebrow mb-8">About the Studio</p>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.05]">
            We build small monuments to the <em className="text-accent not-italic">stories that refused to die.</em>
          </h1>
        </div>
      </section>

      <Section eyebrow="Our Story" title="A studio, not a shop.">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-5 text-muted-foreground leading-[1.75] md:text-lg">
            <p>
              KalpForge began the way most stubborn things do — with a
              conversation that would not end. A sculptor, a historian, and a
              filmmaker met over a shared frustration: the epics they grew up
              inside were being flattened into merchandise.
            </p>
            <p>
              Arjuna reduced to a keychain. Krishna to a fridge magnet.
              We wanted a place where these figures could be given the weight
              they deserve — literally and figuratively.
            </p>
          </div>
          <div className="space-y-5 text-muted-foreground leading-[1.75] md:text-lg">
            <p>
              So we built a studio. A small one. We chose premium materials —
              resin composites, marble, aged brass, brushed metal — for
              permanence and presence. We chose small editions because
              scarcity is honesty.
            </p>
            <p>
              Every piece we make is an argument that reverence and modern
              craftsmanship are not old-fashioned.
            </p>
          </div>

        </div>
      </Section>

      <section className="bg-charcoal text-ivory">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32 grid gap-16 md:grid-cols-2 items-center">
          <div>
            <p className="eyebrow mb-6" style={{ color: "var(--gold)" }}>Our Vision</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.08] text-ivory">
              To make objects that <em className="text-accent not-italic">outlive the shelves they sit on.</em>
            </h2>
          </div>
          <div className="space-y-5 text-ivory/75 leading-[1.75]">
            <p>
              We measure success not in units shipped, but in whether a piece
              is still in a family thirty years from now — moved from a father's
              study to a daughter's mantle, still telling the same story.
            </p>
            <p>
              Over the coming years, KalpForge will move outward through Indian
              mythology, history, cinema, folklore and culture. Each collection
              chosen carefully. None rushed.
            </p>
          </div>
        </div>
      </section>

      <Section eyebrow="Craftsmanship">
        <div className="grid gap-16 md:grid-cols-2 items-center">
          <img
            src={craftImg}
            alt="A sculptor hand-finishing a figurine"
            className="w-full aspect-[4/5] object-cover image-cinematic"
            loading="lazy"
            width={1600}
            height={1000}
          />
          <div>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.08] mb-8">
              Nine months. One figure.
            </h2>
            <ul className="space-y-6 text-muted-foreground">
              <li className="flex gap-6"><span className="font-serif text-accent text-xl">01</span><span>Research. Reading the source, visiting museums, sketching.</span></li>
              <li className="flex gap-6"><span className="font-serif text-accent text-xl">02</span><span>Maquette. The first physical negotiation between story and form.</span></li>
              <li className="flex gap-6"><span className="font-serif text-accent text-xl">03</span><span>Master and mold. Premium composites, metal, and marble bases — chosen for permanence.</span></li>
              <li className="flex gap-6"><span className="font-serif text-accent text-xl">04</span><span>Hand-finish. Every piece is patinated individually. No two are identical.</span></li>
              <li className="flex gap-6"><span className="font-serif text-accent text-xl">05</span><span>Numbering and dispatch. In a signed hand-built case, with certificate.</span></li>
            </ul>
            <div className="mt-10 flex items-center gap-4">
              <GoldRule />
              <span className="eyebrow">Editions of 108</span>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
