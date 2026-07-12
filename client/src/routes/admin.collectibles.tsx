import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/collectibles")({
  component: AdminCollectibles,
});

type Row = {
  id: string; name: string; slug: string; status: string; featured: boolean;
  edition_size: number | null; collection_id: string | null; short_description: string | null;
  created_at: string;
};
type Coll = { id: string; name: string };

function AdminCollectibles() {
  const [rows, setRows] = useState<Row[]>([]);
  const [colls, setColls] = useState<Coll[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: "", slug: "", short_description: "", edition_size: 108,
    collection_id: "", status: "draft", featured: false,
  });

  async function load() {
    setLoading(true);
    const [{ data: c1 }, { data: c2 }] = await Promise.all([
      supabase.from("collectibles").select("*").order("created_at", { ascending: false }),
      supabase.from("collections").select("id,name").order("name"),
    ]);
    setRows((c1 ?? []) as Row[]);
    setColls((c2 ?? []) as Coll[]);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.slug) return toast.error("Name and slug required");
    const payload = { ...form, collection_id: form.collection_id || null };
    const { error } = await supabase.from("collectibles").insert(payload);
    if (error) return toast.error(error.message);
    toast.success("Collectible created");
    setForm({ name: "", slug: "", short_description: "", edition_size: 108, collection_id: "", status: "draft", featured: false });
    load();
  }
  async function patch(id: string, patch: Partial<Row>) {
    const { error } = await supabase.from("collectibles").update(patch).eq("id", id);
    if (error) return toast.error(error.message);
    load();
  }
  async function remove(id: string) {
    if (!confirm("Delete this collectible?")) return;
    const { error } = await supabase.from("collectibles").delete().eq("id", id);
    if (error) return toast.error(error.message);
    load();
  }

  return (
    <div className="space-y-12">
      <h1 className="font-serif text-4xl">Collectibles</h1>

      <form onSubmit={create} className="grid gap-4 md:grid-cols-3 border border-border p-6">
        <Input label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
        <Input label="Slug" value={form.slug} onChange={(v) => setForm({ ...form, slug: v })} />
        <div>
          <label className="eyebrow block mb-2">Collection</label>
          <select value={form.collection_id} onChange={(e) => setForm({ ...form, collection_id: e.target.value })}
            className="w-full bg-transparent border-b border-border py-3">
            <option value="">— none —</option>
            {colls.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <Input label="Short description" value={form.short_description} onChange={(v) => setForm({ ...form, short_description: v })} />
        <div>
          <label className="eyebrow block mb-2">Edition size</label>
          <input type="number" value={form.edition_size} onChange={(e) => setForm({ ...form, edition_size: Number(e.target.value) })}
            className="w-full bg-transparent border-b border-border py-3" />
        </div>
        <div className="flex items-end gap-4">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
            Featured
          </label>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="bg-transparent border-b border-border py-2 text-sm">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
        <button className="md:col-span-3 justify-self-start text-[0.75rem] tracking-[0.22em] uppercase border border-accent px-6 py-3 hover:bg-accent hover:text-accent-foreground transition-colors">Create</button>
      </form>

      {loading ? <p className="text-sm text-muted-foreground">Loading…</p> : (
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase tracking-widest text-muted-foreground">
            <tr>
              <th className="py-3 pr-4">Name</th><th className="pr-4">Slug</th>
              <th className="pr-4">Edition</th><th className="pr-4">Featured</th>
              <th className="pr-4">Status</th><th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-border">
                <td className="py-3 pr-4 font-serif text-lg">{r.name}</td>
                <td className="pr-4 text-muted-foreground">{r.slug}</td>
                <td className="pr-4">{r.edition_size ?? "—"}</td>
                <td className="pr-4">
                  <input type="checkbox" checked={r.featured} onChange={(e) => patch(r.id, { featured: e.target.checked })} />
                </td>
                <td className="pr-4">
                  <select value={r.status} onChange={(e) => patch(r.id, { status: e.target.value })}
                    className="bg-transparent border-b border-border text-xs uppercase tracking-widest">
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </td>
                <td className="text-right">
                  <button onClick={() => remove(r.id)} className="text-xs uppercase tracking-widest text-destructive hover:opacity-70">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function Input({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="eyebrow block mb-2">{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-accent" />
    </div>
  );
}
