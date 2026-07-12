import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/collections")({
  component: AdminCollections,
});

type Row = {
  id: string; name: string; slug: string; status: string; description: string | null;
  created_at: string;
};

function AdminCollections() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", slug: "", description: "", status: "draft" });

  async function load() {
    setLoading(true);
    const { data, error } = await supabase.from("collections").select("*").order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    setRows((data ?? []) as Row[]);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.slug) return toast.error("Name and slug required");
    const { error } = await supabase.from("collections").insert(form);
    if (error) return toast.error(error.message);
    toast.success("Collection created");
    setForm({ name: "", slug: "", description: "", status: "draft" });
    load();
  }
  async function updateStatus(id: string, status: string) {
    const { error } = await supabase.from("collections").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    load();
  }
  async function remove(id: string) {
    if (!confirm("Delete this collection? Collectibles will remain but be unlinked.")) return;
    const { error } = await supabase.from("collections").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    load();
  }

  return (
    <div className="space-y-12">
      <h1 className="font-serif text-4xl">Collections</h1>

      <form onSubmit={create} className="grid gap-4 md:grid-cols-5 border border-border p-6">
        <Input label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
        <Input label="Slug" value={form.slug} onChange={(v) => setForm({ ...form, slug: v })} />
        <Input label="Description" value={form.description} onChange={(v) => setForm({ ...form, description: v })} />
        <div>
          <label className="eyebrow block mb-2">Status</label>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="w-full bg-transparent border-b border-border py-3">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="coming_soon">Coming Soon</option>
          </select>
        </div>
        <button className="text-[0.75rem] tracking-[0.22em] uppercase border border-accent py-3 hover:bg-accent hover:text-accent-foreground transition-colors">Create</button>
      </form>

      {loading ? <p className="text-sm text-muted-foreground">Loading…</p> : (
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase tracking-widest text-muted-foreground">
            <tr><th className="py-3 pr-4">Name</th><th className="pr-4">Slug</th><th className="pr-4">Status</th><th></th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-border">
                <td className="py-3 pr-4 font-serif text-lg">{r.name}</td>
                <td className="pr-4 text-muted-foreground">{r.slug}</td>
                <td className="pr-4">
                  <select value={r.status} onChange={(e) => updateStatus(r.id, e.target.value)}
                    className="bg-transparent border-b border-border text-xs uppercase tracking-widest">
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="coming_soon">Coming Soon</option>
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
