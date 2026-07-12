import { createFileRoute, Outlet, Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — KalpForge" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  ssr: false,
  component: AdminLayout,
});

function AdminLayout() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    let mounted = true;
    async function check() {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        navigate({ to: "/auth" });
        return;
      }
      const userId = data.session.user.id;
      setEmail(data.session.user.email ?? null);
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .eq("role", "admin")
        .maybeSingle();
      let hasAdmin = !!roles;
      if (!hasAdmin) {
        // Bootstrap: first signed-in user becomes admin. Server-side function refuses if an admin already exists.
        const { data: claimed } = await supabase.rpc("claim_first_admin");
        if (claimed === true) hasAdmin = true;
      }
      if (!mounted) return;
      setIsAdmin(hasAdmin);
      setReady(true);
    }
    check();
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) navigate({ to: "/auth" });
    });
    return () => { mounted = false; sub.subscription.unsubscribe(); };
  }, [navigate]);

  async function signOut() {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/" });
  }

  if (!ready) {
    return <div className="min-h-[70vh] flex items-center justify-center text-muted-foreground text-sm tracking-widest uppercase">Loading…</div>;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-6">
        <div className="max-w-md text-center">
          <p className="eyebrow mb-6">Access pending</p>
          <h1 className="font-serif text-3xl mb-4">You do not have studio access yet.</h1>
          <p className="text-muted-foreground text-sm mb-8">
            An existing administrator must grant your account the <code className="text-accent">admin</code> role before you can enter.
          </p>
          <p className="text-xs text-muted-foreground mb-8">Signed in as {email}</p>
          <button onClick={signOut} className="text-xs tracking-widest uppercase border-b border-accent pb-1">Sign out</button>
        </div>
      </div>
    );
  }

  const nav: { to: string; label: string; exact?: boolean }[] = [
    { to: "/admin", label: "Dashboard", exact: true },
    { to: "/admin/collections", label: "Collections" },
    { to: "/admin/collectibles", label: "Collectibles" },
    { to: "/admin/settings", label: "Settings" },
  ];

  return (
    <div className="min-h-[90vh]">
      <div className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="eyebrow mb-1">KalpForge Studio · Admin</p>
            <p className="text-sm text-muted-foreground">{email}</p>
          </div>
          <div className="flex items-center gap-6 flex-wrap">
            {nav.map((n) => {
              const active = n.exact ? pathname === n.to : pathname.startsWith(n.to);
              return (
                <Link key={n.to} to={n.to as unknown as "/admin"}
                  className={`text-[0.75rem] tracking-[0.22em] uppercase hover:text-accent transition-colors ${active ? "text-accent" : "text-foreground/75"}`}>
                  {n.label}
                </Link>
              );
            })}
            <button onClick={signOut} className="text-[0.75rem] tracking-[0.22em] uppercase text-muted-foreground hover:text-destructive">Sign out</button>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-12">
        <Outlet />
      </div>
    </div>
  );
}
