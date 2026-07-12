import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { fetchCollectibleBySlug } from "@/lib/queries";
import { Section } from "@/components/Section";
import heroImg from "@/assets/piece-arjuna.jpg";
import krishnaImg from "@/assets/piece-krishna.jpg";
import bhishmaImg from "@/assets/piece-bhishma.jpg";

function heroFor(slug: string, provided: string | null) {
  if (provided) return provided;
  if (slug.includes("krishna")) return krishnaImg;
  if (slug.includes("bhishma")) return bhishmaImg;
  return heroImg;
}

function makeQuery(slug: string) {
  return {
    queryKey: ["collectible", slug],
    queryFn: async () => {
      const c = await fetchCollectibleBySlug(slug);
      if (!c) throw notFound();
      return c;
    },
  };
}

export const Route = createFileRoute("/collectibles/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(makeQuery(params.slug)),
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Collectible — KalpForge" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `${loaderData.name} — KalpForge` },
        { name: "description", content: loaderData.short_description ?? "A KalpForge collectible." },
        { property: "og:title", content: `${loaderData.name} — KalpForge` },
        { property: "og:description", content: loaderData.short_description ?? "A KalpForge collectible." },
        ...(loaderData.hero_image ? [{ property: "og:image", content: loaderData.hero_image }] : []),
      ],
    };
  },
  component: CollectibleDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl text-center py-40 px-6">
      <p className="eyebrow mb-6">Not found</p>
      <h1 className="font-serif text-4xl mb-6">This piece is not in the archive.</h1>
      <Link to="/collections" className="text-sm uppercase tracking-widest border-b border-accent pb-1">See all pieces</Link>
    </div>
  ),
});

function CollectibleDetail() {
  const { slug } = Route.useParams();
  const { data: c } = useSuspenseQuery(makeQuery(slug));

  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal text-ivory">
        <div className="mx-auto max-w-7xl px-6 md:px-10 pt-24 pb-16 md:pt-32 md:pb-24 grid gap-14 md:grid-cols-[1.1fr_1fr] items-center">
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src={heroFor(c.slug, c.hero_image)}
              alt={c.name}
              className="w-full h-full object-cover image-cinematic"
              width={1200}
              height={1500}
            />
          </div>
          <div>
            <p className="eyebrow mb-6" style={{ color: "var(--gold)" }}>Mahābhārata Series · Edition of {c.edition_size ?? "—"}</p>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.05] text-ivory">{c.name}</h1>
            <p className="mt-8 text-lg text-ivory/75 leading-[1.7] font-serif italic">{c.short_description}</p>
            <a href="#reserve" className="mt-12 inline-block text-[0.78rem] tracking-[0.28em] uppercase border-b border-accent pb-2 text-ivory hover:text-accent transition-colors">
              Reserve interest
            </a>
          </div>
        </div>
      </section>

      {/* Story */}
      <Section eyebrow="The Story">
        <div className="max-w-3xl">
          <p className="font-serif text-2xl md:text-3xl leading-[1.4] text-foreground/90">
            {c.full_story}
          </p>
        </div>
      </Section>

      {/* Specifications */}
      <section className="border-y border-border">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-16 md:py-24 grid gap-16 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow mb-6">Specifications</p>
            <h2 className="font-serif text-4xl leading-[1.08]">Made once. Made right.</h2>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {Object.entries(c.specifications ?? {}).map(([k, v]) => (
              <div key={k} className="border-t border-border pt-4">
                <dt className="eyebrow mb-2">{humanize(k)}</dt>
                <dd className="font-serif text-xl">{String(v)}</dd>
              </div>
            ))}
            <div className="border-t border-border pt-4">
              <dt className="eyebrow mb-2">Edition</dt>
              <dd className="font-serif text-xl">{c.edition_size ?? "—"} pieces, numbered</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Edition Information */}
      <Section eyebrow="Edition">
        <div className="grid gap-14 md:grid-cols-2 items-start">
          <h2 className="font-serif text-4xl md:text-5xl leading-[1.08]">
            <em className="text-accent not-italic">{c.edition_size ?? 108}</em> pieces. <br />No more.
          </h2>
          <div className="space-y-4 text-muted-foreground leading-[1.75]">
            <p>Each piece is numbered by hand on the base and accompanied by a signed certificate of authenticity.</p>
            <p>Once the edition closes, it stays closed. There will be no reissues, no reproductions.</p>
            <p>Delivery is worldwide, in a hand-finished wooden case. Reservations are honored in the order they are received.</p>
          </div>
        </div>
      </Section>

      {/* Reserve Interest */}
      <section id="reserve" className="bg-charcoal text-ivory scroll-mt-24">
        <div className="mx-auto max-w-4xl px-6 md:px-10 py-24 md:py-32">
          <p className="eyebrow mb-6" style={{ color: "var(--gold)" }}>Reserve Interest</p>
          <h2 className="font-serif text-4xl md:text-5xl text-ivory leading-[1.08] mb-6">
            Tell us who you are. <br />We'll tell you when yours is ready.
          </h2>
          <p className="text-ivory/70 max-w-2xl leading-relaxed mb-12">
            This is not an order. It is a conversation. We reach out personally to
            every collector when your piece is being finished.
          </p>
          <ReserveInterestForm collectibleId={c.id} collectibleName={c.name} />
        </div>
      </section>
    </>
  );
}

const reserveSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  country: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
});

function ReserveInterestForm({ collectibleId, collectibleName }: { collectibleId: string; collectibleName: string }) {
  const [state, setState] = useState({ full_name: "", email: "", phone: "", country: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = reserveSchema.safeParse(state);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("reserve_interest").insert({
      collectible_id: collectibleId,
      full_name: parsed.data.full_name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      country: parsed.data.country || null,
      message: parsed.data.message || null,
    });
    setLoading(false);
    if (error) {
      toast.error("Could not submit. Please try again.");
      return;
    }
    setDone(true);
    toast.success("Reservation received. We'll be in touch.");
  }

  if (done) {
    return (
      <div className="border border-accent/40 p-10 text-center">
        <p className="eyebrow mb-4" style={{ color: "var(--gold)" }}>Received</p>
        <h3 className="font-serif text-3xl text-ivory mb-4">Thank you.</h3>
        <p className="text-ivory/70 max-w-md mx-auto">
          Your interest in <em>{collectibleName}</em> has been recorded. We will
          write to you directly when the piece nears completion.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full bg-transparent border-b border-ivory/25 py-3 text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-accent transition-colors";

  return (
    <form onSubmit={onSubmit} className="grid gap-8 md:grid-cols-2">
      <div className="md:col-span-1">
        <label className="eyebrow block mb-2" style={{ color: "var(--gold)" }}>Full Name</label>
        <input required maxLength={100} value={state.full_name} onChange={(e) => setState({ ...state, full_name: e.target.value })} className={inputClass} />
      </div>
      <div>
        <label className="eyebrow block mb-2" style={{ color: "var(--gold)" }}>Email</label>
        <input required type="email" maxLength={255} value={state.email} onChange={(e) => setState({ ...state, email: e.target.value })} className={inputClass} />
      </div>
      <div>
        <label className="eyebrow block mb-2" style={{ color: "var(--gold)" }}>Phone (optional)</label>
        <input maxLength={30} value={state.phone} onChange={(e) => setState({ ...state, phone: e.target.value })} className={inputClass} />
      </div>
      <div>
        <label className="eyebrow block mb-2" style={{ color: "var(--gold)" }}>Country (optional)</label>
        <input maxLength={80} value={state.country} onChange={(e) => setState({ ...state, country: e.target.value })} className={inputClass} />
      </div>
      <div className="md:col-span-2">
        <label className="eyebrow block mb-2" style={{ color: "var(--gold)" }}>Message (optional)</label>
        <textarea maxLength={1000} rows={4} value={state.message} onChange={(e) => setState({ ...state, message: e.target.value })} className={inputClass + " resize-none"} />
      </div>
      <div className="md:col-span-2">
        <button disabled={loading} className="text-[0.78rem] tracking-[0.28em] uppercase border-b border-accent pb-2 text-ivory hover:text-accent disabled:opacity-50">
          {loading ? "Sending…" : "Submit reservation"}
        </button>
      </div>
    </form>
  );
}

function humanize(s: string) {
  return s.replace(/_/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
}
