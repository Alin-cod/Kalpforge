import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
});

type Counts = { collections: number; collectibles: number; reserves: number; subs: number; msgs: number };
type Row = { id: string; created_at?: string; subscribed_at?: string; [k: string]: unknown };

function Dashboard() {
  const [counts, setCounts] = useState<Counts | null>(null);
  const [reserves, setReserves] = useState<Row[]>([]);
  const [msgs, setMsgs] = useState<Row[]>([]);
  const [subs, setSubs] = useState<Row[]>([]);

  useEffect(() => {
    (async () => {
      const [c1, c2, c3, c4, c5, r, m, s] = await Promise.all([
        supabase.from("collections").select("id", { count: "exact", head: true }),
        supabase.from("collectibles").select("id", { count: "exact", head: true }),
        supabase.from("reserve_interest").select("id", { count: "exact", head: true }),
        supabase.from("newsletter_subscribers").select("id", { count: "exact", head: true }),
        supabase.from("contact_messages").select("id", { count: "exact", head: true }),
        supabase.from("reserve_interest").select("*").order("created_at", { ascending: false }).limit(10),
        supabase.from("contact_messages").select("*").order("created_at", { ascending: false }).limit(10),
        supabase.from("newsletter_subscribers").select("*").order("subscribed_at", { ascending: false }).limit(10),
      ]);
      setCounts({
        collections: c1.count ?? 0,
        collectibles: c2.count ?? 0,
        reserves: c3.count ?? 0,
        subs: c4.count ?? 0,
        msgs: c5.count ?? 0,
      });
      setReserves((r.data ?? []) as Row[]);
      setMsgs((m.data ?? []) as Row[]);
      setSubs((s.data ?? []) as Row[]);
    })();
  }, []);

  return (
    <div className="space-y-16">
      <div>
        <h1 className="font-serif text-4xl mb-8">Dashboard</h1>
        <div className="grid gap-4 grid-cols-2 md:grid-cols-5">
          <Stat label="Collections" value={counts?.collections} />
          <Stat label="Collectibles" value={counts?.collectibles} />
          <Stat label="Reservations" value={counts?.reserves} />
          <Stat label="Subscribers" value={counts?.subs} />
          <Stat label="Messages" value={counts?.msgs} />
        </div>
      </div>

      <Panel title="Recent Reservations">
        {reserves.length === 0 ? <Empty /> : (
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-widest text-muted-foreground">
              <tr><th className="py-3 pr-4">Name</th><th className="pr-4">Email</th><th className="pr-4">Country</th><th className="pr-4">Date</th></tr>
            </thead>
            <tbody>
              {reserves.map((r) => (
                <tr key={r.id} className="border-t border-border">
                  <td className="py-3 pr-4 font-serif">{String(r.full_name)}</td>
                  <td className="pr-4">{String(r.email)}</td>
                  <td className="pr-4 text-muted-foreground">{String(r.country ?? "—")}</td>
                  <td className="pr-4 text-muted-foreground">{fmt(r.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Panel>

      <Panel title="Recent Messages">
        {msgs.length === 0 ? <Empty /> : (
          <div className="space-y-6">
            {msgs.map((m) => (
              <div key={m.id} className="border-t border-border pt-4">
                <div className="flex justify-between text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  <span>{String(m.name)} · {String(m.email)}</span>
                  <span>{fmt(m.created_at)}</span>
                </div>
                {m.subject ? <p className="font-serif text-lg">{String(m.subject)}</p> : null}
                <p className="text-sm text-foreground/80 mt-1 whitespace-pre-wrap">{String(m.message)}</p>
              </div>
            ))}
          </div>
        )}
      </Panel>

      <Panel title="Recent Subscribers">
        {subs.length === 0 ? <Empty /> : (
          <ul className="divide-y divide-border">
            {subs.map((s) => (
              <li key={s.id} className="py-3 flex justify-between text-sm">
                <span>{String(s.email)}</span>
                <span className="text-muted-foreground">{fmt(String(s.subscribed_at))}</span>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number | undefined }) {
  return (
    <div className="border border-border p-6">
      <p className="eyebrow mb-3">{label}</p>
      <p className="font-serif text-4xl">{value ?? "—"}</p>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-2xl mb-6">{title}</h2>
      {children}
    </section>
  );
}
function Empty() { return <p className="text-sm text-muted-foreground italic">Nothing yet.</p>; }
function fmt(s: unknown) { try { return new Date(String(s)).toLocaleString(); } catch { return "—"; } }
