import { NextRequest, NextResponse } from "next/server";

import { getRequestUser } from "@/lib/api/requireUser";
import { removeStoredAsset } from "@/lib/cloudflare/assets";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { parseServeTeamSocialLinks } from "@/lib/serve/team";
import { isOwnedServeTeamImage } from "@/lib/serve/team-api";

export const runtime = "nodejs";

function text(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function object(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null;
}

async function requireAdmin(request: NextRequest) {
  const user = await getRequestUser(request);
  if (!user) return { response: NextResponse.json({ error: "Sign in to continue." }, { status: 401 }) };
  if (user.role !== "admin") return { response: NextResponse.json({ error: "Not authorized." }, { status: 403 }) };
  return { user };
}

export async function PATCH(request: NextRequest) {
  const authorization = await requireAdmin(request);
  if ("response" in authorization) return authorization.response;

  const body = object(await request.json().catch(() => null));
  const id = text(body?.id, 64);
  const name = text(body?.name, 160);
  const role = text(body?.role, 160);
  const description = typeof body?.description === "string" ? body.description.trim() : "";
  const profileImageUrl = text(body?.profile_image_url, 2000);
  const sortOrder = Number(body?.sort_order);
  const socialLinks = parseServeTeamSocialLinks(body?.social_links ?? {});
  const published = body?.published;

  if (!id || !name || !profileImageUrl || !Number.isSafeInteger(sortOrder) || sortOrder < 0 || sortOrder > 2147483647 || typeof published !== "boolean" || !socialLinks) {
    return NextResponse.json({ error: "Enter a name, profile image, valid order, and valid social links." }, { status: 400 });
  }

  const db = getSupabaseAdminClient();
  const { data: current, error: readError } = await db
    .from("serve_team_members")
    .select("id,profile_image_url")
    .eq("id", id)
    .maybeSingle();
  if (readError) return NextResponse.json({ error: "Could not update this team member." }, { status: 500 });
  if (!current) return NextResponse.json({ error: "Team member not found." }, { status: 404 });

  if (profileImageUrl !== current.profile_image_url && !await isOwnedServeTeamImage(profileImageUrl, authorization.user.id)) {
    return NextResponse.json({ error: "Upload a verified SERVE profile image to Cloudflare before saving." }, { status: 400 });
  }

  const { data, error } = await db
    .from("serve_team_members")
    .update({
      name,
      role,
      description,
      profile_image_url: profileImageUrl,
      social_links: socialLinks,
      sort_order: sortOrder,
      published,
    })
    .eq("id", id)
    .select("id,name,role,description,profile_image_url,social_links,sort_order,published,created_at,updated_at")
    .maybeSingle();

  if (error) return NextResponse.json({ error: "Could not update this team member." }, { status: 500 });
  if (!data) return NextResponse.json({ error: "Team member not found." }, { status: 404 });

  let cleanupWarning: string | undefined;
  if (current.profile_image_url !== profileImageUrl) {
    try {
      if (!await removeStoredAsset(current.profile_image_url, authorization.user.id, true)) {
        cleanupWarning = "Profile updated, but the old profile image could not be removed from storage.";
      }
    } catch {
      cleanupWarning = "Profile updated, but the old profile image could not be removed from storage.";
    }
  }

  return NextResponse.json({ member: { ...data, gallery: [] }, cleanupWarning });
}

export async function DELETE(request: NextRequest) {
  const authorization = await requireAdmin(request);
  if ("response" in authorization) return authorization.response;

  const body = object(await request.json().catch(() => null));
  const id = text(body?.id, 64);
  if (!id) return NextResponse.json({ error: "Choose a team member to remove." }, { status: 400 });

  const db = getSupabaseAdminClient();
  const { data: member, error: memberError } = await db
    .from("serve_team_members")
    .select("id,profile_image_url")
    .eq("id", id)
    .maybeSingle();
  if (memberError) return NextResponse.json({ error: "Could not remove this team member." }, { status: 500 });
  if (!member) return NextResponse.json({ error: "Team member not found." }, { status: 404 });

  const { data: gallery, error: galleryError } = await db
    .from("serve_team_member_images")
    .select("image_url")
    .eq("team_member_id", id);
  if (galleryError) return NextResponse.json({ error: "Could not remove this team member's gallery." }, { status: 500 });

  const { error: deleteError } = await db.from("serve_team_members").delete().eq("id", id);
  if (deleteError) return NextResponse.json({ error: "Could not remove this team member." }, { status: 500 });

  let cleanupFailed = false;
  const references = new Set([member.profile_image_url, ...(gallery ?? []).map((image) => image.image_url)]);
  for (const reference of references) {
    try {
      if (!await removeStoredAsset(reference, authorization.user.id, true)) cleanupFailed = true;
    } catch {
      cleanupFailed = true;
    }
  }

  return NextResponse.json({
    ok: true,
    cleanupWarning: cleanupFailed
      ? "The team member was removed, but one or more hosted images could not be deleted and need manual cleanup."
      : undefined,
  });
}
