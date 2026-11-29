import { NextRequest, NextResponse } from "next/server";

import { getRequestUser } from "@/lib/api/requireUser";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { getServeTeamMembers } from "@/lib/serve/team-data";
import { isOwnedServeTeamImage } from "@/lib/serve/team-api";
import { parseServeTeamSocialLinks } from "@/lib/serve/team";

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

export async function GET() {
  const result = await getServeTeamMembers(true);
  if (result.error) return NextResponse.json({ error: result.error }, { status: 500 });
  return NextResponse.json({ members: result.members }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const authorization = await requireAdmin(request);
  if ("response" in authorization) return authorization.response;

  const body = object(await request.json().catch(() => null));
  const name = text(body?.name, 160);
  const role = text(body?.role, 160);
  const description = typeof body?.description === "string" ? body.description.trim() : "";
  const profileImageUrl = text(body?.profile_image_url, 2000);
  const sortOrder = body?.sort_order == null ? 10 : Number(body.sort_order);
  const socialLinks = parseServeTeamSocialLinks(body?.social_links ?? {});
  const published = body?.published === undefined ? true : body.published;

  if (!name || !profileImageUrl || !Number.isSafeInteger(sortOrder) || sortOrder < 0 || sortOrder > 2147483647 || typeof published !== "boolean" || !socialLinks) {
    return NextResponse.json({ error: "Enter a name, profile image, valid order, and valid social links." }, { status: 400 });
  }
  if (!await isOwnedServeTeamImage(profileImageUrl, authorization.user.id)) {
    return NextResponse.json({ error: "Upload a verified SERVE profile image to Cloudflare before saving." }, { status: 400 });
  }

  const { data, error } = await getSupabaseAdminClient()
    .from("serve_team_members")
    .insert({
      name,
      role,
      description,
      profile_image_url: profileImageUrl,
      social_links: socialLinks,
      sort_order: sortOrder,
      published,
    })
    .select("id,name,role,description,profile_image_url,social_links,sort_order,published,created_at,updated_at")
    .single();

  if (error) return NextResponse.json({ error: "Could not add this SERVE team member." }, { status: 500 });
  return NextResponse.json({ member: { ...data, gallery: [] } }, { status: 201 });
}
