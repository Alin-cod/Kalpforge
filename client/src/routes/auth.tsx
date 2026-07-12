import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Studio Access — KalpForge" },
      { name: "description", content: "Studio administration sign-in." },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: Auth,
});

const schema = z.object({
  email: z.string().trim().email("Enter a valid email").max(255),
  password: z.string().min(8, "Minimum 8 characters").max(200),
});

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/admin" });
    });
  }, [navigate]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse({ email, password });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    setLoading(true);
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword(parsed.data);
      setLoading(false);
      if (error) return toast.error(error.message);
      navigate({ to: "/admin" });
    } else {
      const { error } = await supabase.auth.signUp({
        ...parsed.data,
        options: { emailRedirectTo: `${window.location.origin}/admin` },
      });
      setLoading(false);
      if (error) return toast.error(error.message);
      toast.success("Account created. An existing admin must grant you access before you can enter the studio.");
      setMode("signin");
    }
  }

  return (
    <section className="min-h-[85vh] flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <p className="eyebrow mb-6">Studio Access</p>
          <h1 className="font-serif text-4xl md:text-5xl leading-[1.1]">
            {mode === "signin" ? "Sign in." : "Request access."}
          </h1>
        </div>
        <form onSubmit={onSubmit} className="space-y-8">
          <div>
            <label className="eyebrow block mb-2">Email</label>
            <input
              type="email"
              required
              value={email}
              maxLength={255}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <div>
            <label className="eyebrow block mb-2">Password</label>
            <input
              type="password"
              required
              value={password}
              minLength={8}
              maxLength={200}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-charcoal text-ivory py-4 text-[0.78rem] tracking-[0.28em] uppercase hover:bg-charcoal/90 disabled:opacity-50 transition-colors"
          >
            {loading ? "…" : mode === "signin" ? "Enter studio" : "Create account"}
          </button>
        </form>
        <div className="mt-10 text-center">
          <button
            onClick={() => setMode((m) => (m === "signin" ? "signup" : "signin"))}
            className="text-xs tracking-widest uppercase text-muted-foreground hover:text-accent"
          >
            {mode === "signin" ? "Request access" : "I already have an account"}
          </button>
        </div>
        <div className="mt-16 text-center">
          <Link to="/" className="text-xs tracking-widest uppercase text-muted-foreground hover:text-accent">← Back to studio</Link>
        </div>
      </div>
    </section>
  );
}
