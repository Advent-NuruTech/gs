import "server-only";

import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import type { ServeTeamGalleryImage, ServeTeamMember } from "@/lib/serve/types";

const PAGE_SIZE = 1000;
const MEMBER_BATCH_SIZE = 100;

export async function getServeTeamMembers(publishedOnly: boolean): Promise<{
  members: ServeTeamMember[];
  error?: string;
}> {
  const db = getSupabaseAdminClient();
  const members: Omit<ServeTeamMember, "gallery">[] = [];

  for (let offset = 0; ; offset += PAGE_SIZE) {
    let query = db
      .from("serve_team_members")
      .select("id,name,role,description,profile_image_url,social_links,sort_order,published,created_at,updated_at")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true })
      .range(offset, offset + PAGE_SIZE - 1);
    if (publishedOnly) query = query.eq("published", true);

    const { data, error } = await query;
    if (error) return { members: [], error: "Could not load SERVE team profiles." };

    const batch = (data ?? []) as Omit<ServeTeamMember, "gallery">[];
    members.push(...batch);
    if (batch.length < PAGE_SIZE) break;
  }

  const images: ServeTeamGalleryImage[] = [];
  for (let memberOffset = 0; memberOffset < members.length; memberOffset += MEMBER_BATCH_SIZE) {
    const ids = members.slice(memberOffset, memberOffset + MEMBER_BATCH_SIZE).map((member) => member.id);
    for (let offset = 0; ; offset += PAGE_SIZE) {
      const { data, error } = await db
        .from("serve_team_member_images")
        .select("id,team_member_id,image_url,caption,sort_order,created_at")
        .in("team_member_id", ids)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true })
        .range(offset, offset + PAGE_SIZE - 1);
      if (error) return { members: [], error: "Could not load SERVE team photo galleries." };

      const batch = (data ?? []) as ServeTeamGalleryImage[];
      images.push(...batch);
      if (batch.length < PAGE_SIZE) break;
    }
  }

  const imagesByMember = new Map<string, ServeTeamGalleryImage[]>();
  for (const image of images) {
    const memberImages = imagesByMember.get(image.team_member_id) ?? [];
    memberImages.push(image);
    imagesByMember.set(image.team_member_id, memberImages);
  }

  return {
    members: members.map((member) => ({
      ...member,
      social_links: member.social_links ?? {},
      gallery: imagesByMember.get(member.id) ?? [],
    })),
  };
}
