import { NextRequest, NextResponse } from "next/server";

import { getRequestUser } from "@/lib/api/requireUser";
import { removeStoredAsset } from "@/lib/cloudflare/assets";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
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

export async function POST(request: NextRequest) {
  const authorization = await requireAdmin(request);
  if ("response" in authorization) return authorization.response;

  const body = object(await request.json().catch(() => null));
  const memberId = text(body?.team_member_id, 64);
  const imageUrl = text(body?.image_url, 2000);
  const caption = text(body?.caption, 500);
  if (!memberId || !imageUrl) return NextResponse.json({ error: "Choose a team member and upload an image." }, { status: 400 });
  if (!await isOwnedServeTeamImage(imageUrl, authorization.user.id)) {
    return NextResponse.json({ error: "Upload a verified SERVE gallery image to Cloudflare before saving." }, { status: 400 });
  }

  const db = getSupabaseAdminClient();
  const { data: member, error: memberError } = await db
    .from("serve_team_members")
    .select("id")
    .eq("id", memberId)
    .maybeSingle();
  if (memberError) return NextResponse.json({ error: "Could not add this team photo." }, { status: 500 });
  if (!member) return NextResponse.json({ error: "Team member not found." }, { status: 404 });

  const { data: lastImage, error: orderError } = await db
    .from("serve_team_member_images")
    .select("sort_order")
    .eq("team_member_id", memberId)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (orderError) return NextResponse.json({ error: "Could not add this team photo." }, { status: 500 });

  const { data, error } = await db
    .from("serve_team_member_images")
    .insert({
      team_member_id: memberId,
      image_url: imageUrl,
      caption,
      sort_order: Number(lastImage?.sort_order ?? 0) + 10,
    })
    .select("id,team_member_id,image_url,caption,sort_order,created_at")
    .single();
  if (error) return NextResponse.json({ error: "Could not add this team photo." }, { status: 500 });
  return NextResponse.json({ image: data }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const authorization = await requireAdmin(request);
  if ("response" in authorization) return authorization.response;

  const body = object(await request.json().catch(() => null));
  const id = text(body?.id, 64);
  const caption = text(body?.caption, 500);
  if (!id) return NextResponse.json({ error: "Choose a team photo." }, { status: 400 });

  const { data, error } = await getSupabaseAdminClient()
    .from("serve_team_member_images")
    .update({ caption })
    .eq("id", id)
    .select("id,team_member_id,image_url,caption,sort_order,created_at")
    .maybeSingle();
  if (error) return NextResponse.json({ error: "Could not update this team photo." }, { status: 500 });
  if (!data) return NextResponse.json({ error: "Team photo not found." }, { status: 404 });
  return NextResponse.json({ image: data });
}

export async function DELETE(request: NextRequest) {
  const authorization = await requireAdmin(request);
  if ("response" in authorization) return authorization.response;

  const body = object(await request.json().catch(() => null));
  const id = text(body?.id, 64);
  if (!id) return NextResponse.json({ error: "Choose a team photo to remove." }, { status: 400 });

  const db = getSupabaseAdminClient();
  const { data: image, error: readError } = await db
    .from("serve_team_member_images")
    .select("id,image_url")
    .eq("id", id)
    .maybeSingle();
  if (readError) return NextResponse.json({ error: "Could not remove this team photo." }, { status: 500 });
  if (!image) return NextResponse.json({ error: "Team photo not found." }, { status: 404 });

  const { error: deleteError } = await db.from("serve_team_member_images").delete().eq("id", id);
  if (deleteError) return NextResponse.json({ error: "Could not remove this team photo." }, { status: 500 });

  let cleanupWarning: string | undefined;
  try {
    if (!await removeStoredAsset(image.image_url, authorization.user.id, true)) {
      cleanupWarning = "The photo was removed from the gallery, but its hosted file could not be deleted.";
    }
  } catch {
    cleanupWarning = "The photo was removed from the gallery, but its hosted file could not be deleted.";
  }

  return NextResponse.json({ ok: true, cleanupWarning });
}
