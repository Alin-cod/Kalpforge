import { supabase } from "@/integrations/supabase/client";

export type Collection = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  cover_image: string | null;
  status: "draft" | "published" | "coming_soon";
  created_at: string;
  updated_at: string;
};

export type Collectible = {
  id: string;
  collection_id: string | null;
  name: string;
  slug: string;
  short_description: string | null;
  full_story: string | null;
  specifications: Record<string, string>;
  edition_size: number | null;
  hero_image: string | null;
  gallery_images: string[];
  featured: boolean;
  status: "draft" | "published";
  created_at: string;
  updated_at: string;
};

export async function fetchCollections() {
  const { data, error } = await supabase
    .from("collections")
    .select("*")
    .in("status", ["published", "coming_soon"])
    .order("status", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as unknown as Collection[];
}

export async function fetchCollectionBySlug(slug: string) {
  const { data, error } = await supabase
    .from("collections")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return data as unknown as Collection | null;
}

export async function fetchCollectibles(opts?: { featured?: boolean; collectionId?: string }) {
  let q = supabase.from("collectibles").select("*").eq("status", "published");
  if (opts?.featured) q = q.eq("featured", true);
  if (opts?.collectionId) q = q.eq("collection_id", opts.collectionId);
  const { data, error } = await q.order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as unknown as Collectible[];
}

export async function fetchCollectibleBySlug(slug: string) {
  const { data, error } = await supabase
    .from("collectibles")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return data as unknown as Collectible | null;
}
