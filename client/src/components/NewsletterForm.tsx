import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const schema = z.object({
  email: z.string().trim().email("Please enter a valid email").max(255),
});

export function NewsletterForm({ variant = "light" }: { variant?: "light" | "dark" }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse({ email });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid email");
      return;
    }
    setLoading(true);
    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert({ email: parsed.data.email });
    setLoading(false);
    if (error && !error.message.toLowerCase().includes("duplicate")) {
      toast.error("Could not subscribe. Please try again.");
      return;
    }
    toast.success("You are on the list. We write rarely.");
    setEmail("");
  }

  const border = variant === "dark" ? "border-ivory/30 text-ivory placeholder:text-ivory/50" : "border-foreground/30 text-foreground placeholder:text-muted-foreground";

  return (
    <form onSubmit={onSubmit} className="flex flex-col sm:flex-row items-stretch gap-3 max-w-lg">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        maxLength={255}
        className={`flex-1 bg-transparent border-b ${border} px-1 py-3 text-sm focus:outline-none focus:border-accent transition-colors`}
      />
      <button
        type="submit"
        disabled={loading}
        className="text-[0.75rem] tracking-[0.28em] uppercase border-b border-accent pb-2 hover:text-accent disabled:opacity-50 transition-colors self-start sm:self-auto"
      >
        {loading ? "Sending…" : "Join the list"}
      </button>
    </form>
  );
}
