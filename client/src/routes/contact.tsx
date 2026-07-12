import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — KalpForge" },
      { name: "description", content: "Reach the KalpForge studio directly. We reply to every message." },
      { property: "og:title", content: "Contact — KalpForge" },
      { property: "og:description", content: "Reach the KalpForge studio directly. We reply to every message." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  subject: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().min(4, "Please write a short message").max(1000),
});

function Contact() {
  const [s, setS] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(s);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("contact_messages").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject || null,
      message: parsed.data.message,
    });
    setLoading(false);
    if (error) {
      toast.error("Could not send. Please try again.");
      return;
    }
    setDone(true);
    toast.success("Message sent. We'll reply within a few days.");
  }

  return (
    <>
      <section className="pt-32 pb-8">
        <div className="mx-auto max-w-4xl px-6 md:px-10 text-center">
          <p className="eyebrow mb-8">Contact</p>
          <h1 className="font-serif text-5xl md:text-6xl leading-[1.05]">
            Write to the studio. <br /><em className="text-accent not-italic">We read every message.</em>
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 md:px-10 py-16 md:py-24 grid gap-16 md:grid-cols-[1fr_1.2fr]">
        <aside className="space-y-10">
          <div>
            <p className="eyebrow mb-3">Email</p>
            <a href="mailto:studio@kalpforge.com" className="font-serif text-2xl hover:text-accent">studio@kalpforge.com</a>
          </div>
          <div>
            <p className="eyebrow mb-3">Studio</p>
            <p className="text-muted-foreground leading-relaxed">
              KalpForge Studio<br />
              Bengaluru · Mumbai<br />
              India
            </p>
          </div>
          <div>
            <p className="eyebrow mb-3">Elsewhere</p>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-accent">Instagram</a></li>
              <li><a href="#" className="hover:text-accent">YouTube</a></li>
              <li><a href="#" className="hover:text-accent">Behance</a></li>
            </ul>
          </div>
        </aside>

        {done ? (
          <div className="border border-accent/40 p-10">
            <p className="eyebrow mb-4">Received</p>
            <h3 className="font-serif text-3xl mb-4">Thank you.</h3>
            <p className="text-muted-foreground">We'll reply from studio@kalpforge.com within a few days.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-8">
            <Field label="Name" value={s.name} onChange={(v) => setS({ ...s, name: v })} required maxLength={100} />
            <Field label="Email" type="email" value={s.email} onChange={(v) => setS({ ...s, email: v })} required maxLength={255} />
            <Field label="Subject (optional)" value={s.subject} onChange={(v) => setS({ ...s, subject: v })} maxLength={200} />
            <div>
              <label className="eyebrow block mb-2">Message</label>
              <textarea
                required
                rows={5}
                maxLength={1000}
                value={s.message}
                onChange={(e) => setS({ ...s, message: e.target.value })}
                className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-accent transition-colors resize-none"
              />
            </div>
            <button disabled={loading} className="justify-self-start text-[0.78rem] tracking-[0.28em] uppercase border-b border-accent pb-2 hover:text-accent disabled:opacity-50">
              {loading ? "Sending…" : "Send message"}
            </button>
          </form>
        )}
      </section>
    </>
  );
}

function Field({ label, value, onChange, type = "text", required, maxLength }: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; required?: boolean; maxLength?: number;
}) {
  return (
    <div>
      <label className="eyebrow block mb-2">{label}</label>
      <input
        type={type}
        required={required}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-accent transition-colors"
      />
    </div>
  );
}
