import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/settings")({
  component: Settings,
});

function Settings() {
  const [email, setEmail] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
  }, []);

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) return toast.error("Minimum 8 characters");
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Password updated");
    setPassword("");
  }

  return (
    <div className="max-w-2xl space-y-16">
      <div>
        <h1 className="font-serif text-4xl mb-2">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your studio account.</p>
      </div>

      <section>
        <h2 className="font-serif text-2xl mb-6">Account</h2>
        <div className="border-t border-border pt-4">
          <p className="eyebrow mb-2">Email</p>
          <p className="font-serif text-xl">{email ?? "—"}</p>
        </div>
      </section>

      <section>
        <h2 className="font-serif text-2xl mb-6">Change password</h2>
        <form onSubmit={changePassword} className="space-y-6">
          <div>
            <label className="eyebrow block mb-2">New password</label>
            <input
              type="password" required minLength={8} maxLength={200}
              value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-accent"
            />
          </div>
          <button disabled={loading} className="text-[0.75rem] tracking-[0.22em] uppercase border border-accent px-6 py-3 hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-50">
            {loading ? "…" : "Update password"}
          </button>
        </form>
      </section>

      <section>
        <h2 className="font-serif text-2xl mb-6">Granting admin access</h2>
        <p className="text-sm text-muted-foreground leading-[1.7] max-w-xl">
          To grant admin access to a new user, an existing administrator must add
          a row to the <code className="text-accent">user_roles</code> table with that user's
          id and the role <code className="text-accent">admin</code>. Contact your studio lead.
        </p>
      </section>
    </div>
  );
}
