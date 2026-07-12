
-- Roles
CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role);
$$;

CREATE POLICY "users view own roles" ON public.user_roles FOR SELECT TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

-- Updated-at helper
CREATE OR REPLACE FUNCTION public.set_updated_at() RETURNS TRIGGER
LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

-- Collections
CREATE TABLE public.collections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  cover_image TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','coming_soon')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.collections TO anon, authenticated;
GRANT ALL ON public.collections TO service_role;
GRANT INSERT, UPDATE, DELETE ON public.collections TO authenticated;
ALTER TABLE public.collections ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read published collections" ON public.collections FOR SELECT
  USING (status IN ('published','coming_soon') OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admins manage collections" ON public.collections FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_collections_updated BEFORE UPDATE ON public.collections
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Collectibles
CREATE TABLE public.collectibles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id UUID REFERENCES public.collections(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  short_description TEXT,
  full_story TEXT,
  specifications JSONB NOT NULL DEFAULT '{}'::jsonb,
  edition_size INTEGER,
  hero_image TEXT,
  gallery_images JSONB NOT NULL DEFAULT '[]'::jsonb,
  featured BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.collectibles TO anon, authenticated;
GRANT ALL ON public.collectibles TO service_role;
GRANT INSERT, UPDATE, DELETE ON public.collectibles TO authenticated;
ALTER TABLE public.collectibles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read published collectibles" ON public.collectibles FOR SELECT
  USING (status = 'published' OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admins manage collectibles" ON public.collectibles FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_collectibles_updated BEFORE UPDATE ON public.collectibles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Reserve Interest
CREATE TABLE public.reserve_interest (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  collectible_id UUID REFERENCES public.collectibles(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  country TEXT,
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.reserve_interest TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.reserve_interest TO authenticated;
GRANT ALL ON public.reserve_interest TO service_role;
ALTER TABLE public.reserve_interest ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone submit reserve interest" ON public.reserve_interest FOR INSERT
  WITH CHECK (true);
CREATE POLICY "admins read reserve interest" ON public.reserve_interest FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admins delete reserve interest" ON public.reserve_interest FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Newsletter
CREATE TABLE public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.newsletter_subscribers TO anon, authenticated;
GRANT SELECT, DELETE ON public.newsletter_subscribers TO authenticated;
GRANT ALL ON public.newsletter_subscribers TO service_role;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone subscribe" ON public.newsletter_subscribers FOR INSERT WITH CHECK (true);
CREATE POLICY "admins read subscribers" ON public.newsletter_subscribers FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admins delete subscribers" ON public.newsletter_subscribers FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Contact Messages
CREATE TABLE public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT SELECT, DELETE ON public.contact_messages TO authenticated;
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone contact" ON public.contact_messages FOR INSERT WITH CHECK (true);
CREATE POLICY "admins read contact" ON public.contact_messages FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admins delete contact" ON public.contact_messages FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Seed Mahabharata Series
INSERT INTO public.collections (name, slug, description, status) VALUES
  ('Mahabharata Series', 'mahabharata-series',
   'The inaugural collection from KalpForge — a meditation in bronze, resin, and reverence on the epic that shaped a civilization.',
   'published');

INSERT INTO public.collectibles (collection_id, name, slug, short_description, full_story, specifications, edition_size, featured, status)
SELECT id,
  'Arjuna — The Doubting Archer',
  'arjuna-the-doubting-archer',
  'The moment before the war. Gāṇḍīva lowered. A prince becoming a student.',
  'On the field of Kurukshetra, before the first conch was blown, Arjuna set down his bow. This piece captures that stillness — the greatest warrior of his age suspended between duty and grief, listening. Sculpted from a single reference maquette and cast in cold-cast bronze, each figure is hand-finished and numbered.',
  '{"material":"Cold-cast bronze on marble base","height":"32 cm","weight":"3.8 kg","finish":"Hand-patinated"}'::jsonb,
  108, true, 'published'
FROM public.collections WHERE slug = 'mahabharata-series';

INSERT INTO public.collectibles (collection_id, name, slug, short_description, full_story, specifications, edition_size, featured, status)
SELECT id,
  'Krishna — The Charioteer',
  'krishna-the-charioteer',
  'Reins in hand, gaze forward. The friend who became the guide.',
  'A study of Krishna as sārathi — not the flute-player of Vrindavan, but the counselor whose voice steadied a kingdom. Composed with quiet asymmetry so the eye travels from the wheel, up the reins, to the faint smile that has puzzled scholars for centuries.',
  '{"material":"Cold-cast bronze on marble base","height":"34 cm","weight":"4.1 kg","finish":"Hand-patinated"}'::jsonb,
  108, true, 'published'
FROM public.collections WHERE slug = 'mahabharata-series';

INSERT INTO public.collectibles (collection_id, name, slug, short_description, full_story, specifications, edition_size, featured, status)
SELECT id,
  'Bhishma — Vow of the Ganga-Born',
  'bhishma-vow-of-the-ganga-born',
  'The pledge that outlived kings.',
  'Bhishma stands at the moment of his terrible oath — a young prince renouncing throne and lineage so his father might love again. The piece is deliberately unadorned; the burden is the story.',
  '{"material":"Cold-cast bronze on marble base","height":"36 cm","weight":"4.4 kg","finish":"Hand-patinated"}'::jsonb,
  108, false, 'published'
FROM public.collections WHERE slug = 'mahabharata-series';

INSERT INTO public.collections (name, slug, description, status) VALUES
  ('Ramayana Series', 'ramayana-series', 'Coming soon — the exile, the arrow, and the return.', 'coming_soon'),
  ('Cinema of the Golden Age', 'cinema-golden-age', 'Coming soon — a tribute to Indian cinema''s silver decades.', 'coming_soon');
