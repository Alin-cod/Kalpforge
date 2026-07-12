import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import heroStudio from "@/assets/hero-studio.jpg";
import craftImg from "@/assets/craft-modern.jpg";
import arjunaImg from "@/assets/piece-arjuna.jpg";
import krishnaImg from "@/assets/piece-krishna.jpg";
import bhishmaImg from "@/assets/piece-bhishma.jpg";
import { NewsletterForm } from "@/components/NewsletterForm";
import { fetchCollectibles } from "@/lib/queries";

const featuredQuery = {
  queryKey: ["collectibles", "featured"],
  queryFn: () => fetchCollectibles({ featured: true }),
};

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(featuredQuery),
  component: Index,
});

// Future collections the studio has committed to. Each defines its own accent.
const CHAPTERS: { key: string; index: string; title: string; note: string }[] = [
  { key: "mahabharata", index: "01", title: "Mahābhārata",     note: "The first chapter — available now." },
  { key: "cinema",      index: "02", title: "Cinema",          note: "A tribute to the golden age of Indian film." },
  { key: "history",     index: "03", title: "History",         note: "Figures who bent the arc of a subcontinent." },
  { key: "folklore",    index: "04", title: "Folklore",        note: "Regional stories the anthologies missed." },
  { key: "space",       index: "05", title: "Space",           note: "The Indian imagination, looking outward." },
  { key: "original",    index: "06", title: "Original IP",     note: "Characters born in the studio itself." },
];

function Index() {
  const { data: featured } = useSuspenseQuery(featuredQuery);
  return (
    <>
      {/* HERO — studio-first, not collection-first */}
      <section className="relative isolate overflow-hidden bg-charcoal text-ivory">
        <div className="absolute inset-0">
          <img
            src={heroStudio}
            alt=""
            className="w-full h-full object-cover image-cinematic opacity-70"
            width={1920}
            height={1280}
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/60" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 md:px-10 min-h-[92vh] flex flex-col justify-end pb-24 pt-40">
          <div className="max-w-3xl fade-up">
            <div className="flex items-center gap-4 mb-10">
              <span className="rule-gold" />
              <p className="eyebrow-gold">KalpForge · A Studio Inspired by Stories</p>
            </div>
            <h1 className="font-serif text-[2.8rem] sm:text-6xl md:text-[5.2rem] leading-[0.98] tracking-[-0.02em] text-ivory">
              A premium collectible <br />
              studio, <em className="not-italic text-accent font-light">inspired by stories.</em>
            </h1>
            <p className="mt-10 max-w-xl text-ivory/70 leading-[1.75] text-[15px]">
              We take a single subject — a myth, a film, a chapter of history —
              and spend the time it deserves. What leaves the studio is small,
              numbered, and made to be lived with for a long time.
            </p>
            <div className="mt-14 flex flex-wrap items-center gap-10">
              <Link to="/collections" className="link-refined-underline">Explore collections</Link>
              <Link to="/about" className="text-[0.72rem] tracking-[0.28em] uppercase text-ivory/55 hover:text-accent transition-colors">The studio</Link>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-6 right-6 md:right-10 hidden md:block">
          <p className="eyebrow text-ivory/40">Est. MMXXVI · Small editions · No reissues</p>
        </div>
      </section>

      {/* WHAT KALPFORGE IS */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32 grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow mb-6">The Studio</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] tracking-[-0.02em]">
              Not a shop. <br />
              <span className="text-accent">A cabinet of wonders.</span>
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6 space-y-6 text-[15px] text-ivory/70 leading-[1.85]">
            <p>
              KalpForge is a collectible studio, not an ecommerce brand. Each
              collection is a study — mythology, cinema, history, folklore, and
              stories still being written — pursued with the patience of a
              publisher, not the pace of a factory.
            </p>
            <p>
              Editions are small. Numbers are honest. There are no discounts,
              no urgency, no carts to abandon. If a piece speaks to you, you
              tell us; we tell you when yours is ready.
            </p>
            <div className="pt-4 grid grid-cols-3 gap-8 border-t border-border/60 mt-8">
              <Stat label="Editions" value="Small" hint="Never reissued" />
              <Stat label="Craft" value="By hand" hint="Studio-finished" />
              <Stat label="Time" value="Slow" hint="As long as it takes" />
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTERS INDEX — establishes the studio's larger world before Mahabharata */}
      <section className="bg-slate-deep">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32">
          <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow mb-6">The Chapters</p>
              <h2 className="font-serif text-4xl md:text-5xl leading-[1.05]">
                A studio moves in <em className="text-accent not-italic">chapters,</em> not seasons.
              </h2>
            </div>
            <p className="text-sm text-ivory/50 max-w-sm leading-relaxed">
              Six studies planned across the coming years. Each chapter closes
              before the next begins.
            </p>
          </div>
          <ul className="divide-y divide-border/60 border-y border-border/60">
            {CHAPTERS.map((ch) => (
              <li
                key={ch.key}
                data-collection={ch.key}
                className="group grid grid-cols-[3.5rem_1fr_auto] items-center gap-6 py-6 md:py-8 transition-colors hover:bg-charcoal/40"
              >
                <span className="eyebrow-gold text-[0.72rem]">{ch.index}</span>
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl leading-none">
                    {ch.title}
                  </h3>
                  <p className="mt-2 text-xs md:text-sm text-ivory/50">{ch.note}</p>
                </div>
                <span className="text-[0.68rem] tracking-[0.28em] uppercase text-ivory/40 group-hover:text-accent transition-colors">
                  {ch.key === "mahabharata" ? "Available" : "In the workshop"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FEATURED — Mahabharata as the FIRST collection, not the whole brand */}
      <section data-collection="mahabharata" className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32">
          <div className="flex items-end justify-between mb-16 md:mb-24 flex-wrap gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-6">
                <span className="rule-gold" />
                <p className="eyebrow-gold">Chapter One · Available Now</p>
              </div>
              <h2 className="font-serif text-4xl md:text-6xl leading-[1.02] tracking-[-0.02em]">
                The Mahābhārata Series.
              </h2>
              <p className="mt-8 max-w-xl text-ivory/65 leading-[1.85] text-[15px]">
                The first study — three figures from the field of Kurukshetra,
                reinterpreted as modern collectible objects. Not statues.
                Not merchandise. Small monuments to a pause before the war.
              </p>
            </div>
            <Link to="/collections" className="link-refined-underline">See the full series</Link>
          </div>

          <div className="grid gap-8 md:gap-10 md:grid-cols-3">
            {featured.map((c, idx) => (
              <Link
                key={c.id}
                to="/collectibles/$slug"
                params={{ slug: c.slug }}
                className="card-collectible group block"
              >
                <div className="aspect-[3/4] overflow-hidden bg-charcoal">
                  <img
                    src={c.hero_image ?? getFallbackImage(c.slug)}
                    alt={`${c.name} — collectible piece`}
                    className="w-full h-full object-cover image-cinematic transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    loading={idx === 0 ? "eager" : "lazy"}
                    width={1200}
                    height={1600}
                  />
                </div>
                <div className="p-6 md:p-7 flex items-start justify-between gap-4 border-t border-border/60">
                  <div className="min-w-0">
                    <p className="eyebrow mb-2">№ {String(idx + 1).padStart(2, "0")} · Edition of {c.edition_size ?? "—"}</p>
                    <h3 className="font-serif text-2xl leading-tight group-hover:text-accent transition-colors truncate">
                      {c.name}
                    </h3>
                    <p className="mt-2 text-sm text-ivory/55 leading-relaxed line-clamp-2">
                      {c.short_description}
                    </p>
                  </div>
                  <span aria-hidden className="mt-1 text-accent text-lg opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CRAFT — modern collectible finishing, not bronze pouring */}
      <section className="bg-slate-deep">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32 grid gap-16 md:grid-cols-2 items-center">
          <div className="order-2 md:order-1">
            <p className="eyebrow mb-6">The Craft</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] tracking-[-0.02em]">
              Made slowly, <em className="text-accent not-italic">on purpose.</em>
            </h2>
            <div className="mt-8 space-y-5 text-ivory/65 leading-[1.85] text-[15px]">
              <p>
                Concept becomes maquette. Maquette becomes master. Master
                becomes a small run of hand-finished pieces — inspected,
                numbered, and delivered in a hand-built case.
              </p>
              <p>
                Materials are chosen for permanence: resin composites, brushed
                metal, marble, aged brass. Nothing about the process is fast.
                That is the point.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-4">
              <span className="rule-gold" />
              <span className="eyebrow-gold">Small editions · Hand-finished · Numbered</span>
            </div>
          </div>
          <div className="order-1 md:order-2 aspect-[4/5] md:aspect-[4/5] overflow-hidden">
            <img
              src={craftImg}
              alt="Finishing a collectible piece in the KalpForge studio"
              className="w-full h-full object-cover image-cinematic"
              loading="lazy"
              width={1600}
              height={1200}
            />
          </div>
        </div>
      </section>

      {/* STUDIO LETTER */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-4xl px-6 md:px-10 py-24 md:py-32 text-center">
          <p className="eyebrow-gold mb-8">The Studio Letter</p>
          <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] tracking-[-0.02em] mb-6">
            Occasional letters from <br className="hidden md:block" />the workshop.
          </h2>
          <p className="text-ivory/60 max-w-xl mx-auto mb-12 leading-[1.85] text-[15px]">
            New editions, studio notes, and the stories behind each piece —
            sent when there is something worth saying. Never more.
          </p>
          <div className="flex justify-center">
            <NewsletterForm variant="dark" />
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div>
      <p className="eyebrow mb-3">{label}</p>
      <p className="font-serif text-2xl text-ivory">{value}</p>
      <p className="mt-1 text-xs text-ivory/40">{hint}</p>
    </div>
  );
}

function getFallbackImage(slug: string) {
  if (slug.includes("krishna")) return krishnaImg;
  if (slug.includes("bhishma")) return bhishmaImg;
  return arjunaImg;
}
