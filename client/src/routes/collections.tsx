import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { fetchCollections, fetchCollectibles } from "@/lib/queries";
import { Section } from "@/components/Section";
import krishnaImg from "@/assets/piece-krishna.jpg";
import bhishmaImg from "@/assets/piece-bhishma.jpg";
import arjunaImg from "@/assets/piece-arjuna.jpg";

const collectionsQuery = {
  queryKey: ["collections", "all"],
  queryFn: fetchCollections,
};
const collectiblesQuery = {
  queryKey: ["collectibles", "all"],
  queryFn: () => fetchCollectibles(),
};

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — KalpForge" },
      { name: "description", content: "The Mahabharata Series and future collections from KalpForge Studio." },
      { property: "og:title", content: "Collections — KalpForge" },
      { property: "og:description", content: "The Mahabharata Series and future collections from KalpForge Studio." },
    ],
  }),
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(collectionsQuery),
      context.queryClient.ensureQueryData(collectiblesQuery),
    ]);
  },
  component: Collections,
});

function Collections() {
  const { data: collections } = useSuspenseQuery(collectionsQuery);
  const { data: collectibles } = useSuspenseQuery(collectiblesQuery);
  const active = collections.filter((c) => c.status === "published");
  const upcoming = collections.filter((c) => c.status === "coming_soon");

  return (
    <>
      <section className="pt-32 pb-8">
        <div className="mx-auto max-w-4xl px-6 md:px-10 text-center">
          <p className="eyebrow mb-8">The Collections</p>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.05]">
            A studio moves through <em className="text-accent not-italic">chapters,</em> not seasons.
          </h1>
        </div>
      </section>

      {active.map((collection) => {
        const items = collectibles.filter((c) => c.collection_id === collection.id);
        return (
          <Section key={collection.id} eyebrow={`Collection I · ${new Date(collection.created_at).getFullYear()}`} title={collection.name}>
            <p className="max-w-2xl text-muted-foreground leading-[1.75] md:text-lg -mt-6 mb-16">
              {collection.description}
            </p>
            <div className="grid gap-x-10 gap-y-16 md:grid-cols-3">
              {items.map((c, idx) => (
                <Link
                  key={c.id}
                  to="/collectibles/$slug"
                  params={{ slug: c.slug }}
                  className="group block"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-secondary mb-6">
                    <img
                      src={c.hero_image ?? fallback(c.slug)}
                      alt={`${c.name}`}
                      className="w-full h-full object-cover image-cinematic transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                      loading="lazy"
                      width={1200}
                      height={1500}
                    />
                  </div>
                  <p className="eyebrow mb-3">Edition of {c.edition_size ?? "—"}</p>
                  <h3 className="font-serif text-2xl mb-2 group-hover:text-accent transition-colors">{c.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{c.short_description}</p>
                </Link>
              ))}
            </div>
          </Section>
        );
      })}

      {upcoming.length > 0 && (
        <section className="bg-charcoal text-ivory">
          <div className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32">
            <p className="eyebrow mb-6" style={{ color: "var(--gold)" }}>In the workshop</p>
            <h2 className="font-serif text-4xl md:text-5xl text-ivory max-w-3xl leading-[1.08] mb-16">
              Future collections.
            </h2>
            <div className="grid gap-10 md:grid-cols-2">
              {upcoming.map((c) => (
                <div key={c.id} className="border border-ivory/15 p-10">
                  <p className="eyebrow mb-4" style={{ color: "var(--gold)" }}>Coming Soon</p>
                  <h3 className="font-serif text-3xl text-ivory mb-3">{c.name}</h3>
                  <p className="text-ivory/60 leading-relaxed">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function fallback(slug: string) {
  if (slug.includes("krishna")) return krishnaImg;
  if (slug.includes("bhishma")) return bhishmaImg;
  return arjunaImg;
}
