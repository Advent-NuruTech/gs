import { NextRequest, NextResponse } from "next/server";

import { getRequestUser } from "@/lib/api/requireUser";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";

function text(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function pillarValues(body: Record<string, unknown>) {
  const pillarNumber = Number(body.pillar_number);
  const title = text(body.title, 160);
  const description = typeof body.description === "string" ? body.description.trim() : "";

  if (!Number.isInteger(pillarNumber) || pillarNumber < 1 || pillarNumber > 200 || !title) return null;
  if (typeof body.published !== "boolean") return null;

  return {
    pillar_number: pillarNumber,
    title,
    description,
    published: body.published,
  };
}

async function requireAdmin(request: NextRequest) {
  const user = await getRequestUser(request);
  if (!user) return { response: NextResponse.json({ error: "Sign in to continue." }, { status: 401 }) };
  if (user.role !== "admin") return { response: NextResponse.json({ error: "Not authorized." }, { status: 403 }) };
  return { user };
}

export async function GET(request: NextRequest) {
  const authorization = await requireAdmin(request);
  if ("response" in authorization) return authorization.response;

  const { data, error } = await getSupabaseAdminClient()
    .from("serve_seven_pillars")
    .select("*")
    .order("pillar_number", { ascending: true });

  if (error) return NextResponse.json({ error: "Could not load the SERVE Seven Pillars." }, { status: 500 });
  return NextResponse.json({ pillars: data });
}

export async function POST(request: NextRequest) {
  const authorization = await requireAdmin(request);
  if ("response" in authorization) return authorization.response;

  const body = await request.json().catch(() => null);
  const values = body && typeof body === "object" ? pillarValues(body) : null;
  if (!values) return NextResponse.json({ error: "Enter a valid pillar number and title." }, { status: 400 });

  const { data, error } = await getSupabaseAdminClient()
    .from("serve_seven_pillars")
    .insert(values)
    .select("*")
    .single();

  if (error) {
    const message = error.code === "23505" ? "That pillar number is already in use." : "Could not add this pillar.";
    return NextResponse.json({ error: message }, { status: error.code === "23505" ? 409 : 500 });
  }
  return NextResponse.json({ pillar: data }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const authorization = await requireAdmin(request);
  if ("response" in authorization) return authorization.response;

  const body = await request.json().catch(() => null);
  const id = text(body?.id, 64);
  const values = body && typeof body === "object" ? pillarValues(body) : null;
  if (!id || !values) return NextResponse.json({ error: "Enter a valid pillar number and title." }, { status: 400 });

  const { data, error } = await getSupabaseAdminClient()
    .from("serve_seven_pillars")
    .update(values)
    .eq("id", id)
    .select("*")
    .maybeSingle();

  if (error) {
    const message = error.code === "23505" ? "That pillar number is already in use." : "Could not update this pillar.";
    return NextResponse.json({ error: message }, { status: error.code === "23505" ? 409 : 500 });
  }
  if (!data) return NextResponse.json({ error: "Pillar not found." }, { status: 404 });
  return NextResponse.json({ pillar: data });
}
