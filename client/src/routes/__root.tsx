import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { supabase } from "@/integrations/supabase/client";
import { Toaster } from "sonner";
import logoAsset from "@/assets/kalpforge-logo.asset.json";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow mb-6">404</p>
        <h1 className="text-5xl text-foreground">Not in the archive.</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          The page you are looking for is not part of the studio.
        </p>
        <div className="mt-8">
          <Link to="/" className="inline-block border-b border-accent pb-1 text-sm tracking-widest uppercase text-foreground hover:text-accent transition-colors">
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-3xl text-foreground">Something went quiet.</h1>
        <p className="mt-3 text-sm text-muted-foreground">Please try again in a moment.</p>
        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="border-b border-accent pb-1 text-sm tracking-widest uppercase hover:text-accent"
          >
            Try again
          </button>
          <a href="/" className="border-b border-border pb-1 text-sm tracking-widest uppercase hover:text-accent">Home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "KalpForge — A Premium Collectible Studio" },
      {
        name: "description",
        content:
          "KalpForge is a premium collectible studio inspired by stories — mythology, cinema, history, folklore. Small editions, museum-grade craftsmanship.",
      },
      { name: "author", content: "KalpForge" },
      { property: "og:title", content: "KalpForge — A Premium Collectible Studio" },
      { property: "og:description", content: "Small-edition, hand-finished collectibles from a studio that treats stories as source material." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#0F1115" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: logoAsset.url, type: "image/jpeg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,300;9..144,400;9..144,500;9..144,600&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSignedIn(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => setSignedIn(!!session));
    return () => sub.subscription.unsubscribe();
  }, []);

  const nav = [
    { to: "/", label: "Home" },
    { to: "/collections", label: "Collections" },
    { to: "/about", label: "About" },
    { to: "/community", label: "Community" },
    { to: "/contact", label: "Contact" },
  ] as const;

  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 md:px-10 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={logoAsset.url}
            alt="KalpForge"
            className="h-9 w-9 rounded-sm object-cover ring-1 ring-border/50"
            width={72}
            height={72}
          />
          <span className="font-serif text-xl tracking-tight text-ivory group-hover:text-accent transition-colors">KalpForge</span>
        </Link>
        <nav className="hidden md:flex items-center gap-10">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-[0.72rem] tracking-[0.28em] uppercase text-ivory/60 hover:text-ivory transition-colors"
              activeProps={{ className: "text-accent" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
          {signedIn && (
            <Link to="/admin" className="text-[0.72rem] tracking-[0.28em] uppercase text-accent">Admin</Link>
          )}
        </nav>
        <button
          className="md:hidden text-xs tracking-widest uppercase text-ivory/80"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border">
          <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col gap-5">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="text-sm tracking-[0.28em] uppercase text-ivory/80"
              >
                {n.label}
              </Link>
            ))}
            {signedIn && (
              <Link to="/admin" onClick={() => setOpen(false)} className="text-sm tracking-[0.28em] uppercase text-accent">Admin</Link>
            )}
          </div>
        </div>
      )}
    </header>

  );
}

function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-20 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={logoAsset.url} alt="" className="h-10 w-10 rounded-sm object-cover" width={80} height={80} />
            <span className="font-serif text-2xl">KalpForge</span>
          </div>
          <p className="mt-6 max-w-md text-sm text-muted-foreground leading-[1.8]">
            A premium collectible studio inspired by stories. Small editions,
            museum-grade craft, designed to be lived with — not merely owned.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-5">Studio</p>
          <ul className="space-y-3 text-sm text-ivory/70">
            <li><Link to="/collections" className="hover:text-accent">Collections</Link></li>
            <li><Link to="/about" className="hover:text-accent">About</Link></li>
            <li><Link to="/community" className="hover:text-accent">Community</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-5">Elsewhere</p>
          <ul className="space-y-3 text-sm text-ivory/70">
            <li><a href="#" className="hover:text-accent">Instagram</a></li>
            <li><a href="#" className="hover:text-accent">YouTube</a></li>
            <li><a href="mailto:studio@kalpforge.com" className="hover:text-accent">studio@kalpforge.com</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[0.68rem] text-muted-foreground tracking-[0.28em] uppercase">
          <span>© {new Date().getFullYear()} KalpForge</span>
          <span>A studio inspired by stories</span>
        </div>
      </div>
    </footer>

  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
      <Toaster position="bottom-center" toastOptions={{ style: { fontFamily: "var(--font-sans)" } }} />
    </QueryClientProvider>
  );
}
