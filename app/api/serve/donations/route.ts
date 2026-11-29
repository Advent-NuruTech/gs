import { NextRequest, NextResponse } from "next/server";

import { getRequestUser } from "@/lib/api/requireUser";
import { initializeTransaction } from "@/lib/paystack/api";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

async function requireAdmin(request: NextRequest) {
  const user = await getRequestUser(request);
  if (!user) return { response: NextResponse.json({ error: "Sign in to continue." }, { status: 401 }) };
  if (user.role !== "admin") return { response: NextResponse.json({ error: "Not authorized." }, { status: 403 }) };
  return { user };
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const amountInput = cleanText(body?.amount, 40);
  const donorName = cleanText(body?.donorName, 120);
  const donorEmail = cleanText(body?.email, 254).toLowerCase();

  if (!/^\d+(?:\.\d{1,2})?$/.test(amountInput)) {
    return NextResponse.json({ error: "Enter a donation amount of at least KES 1." }, { status: 400 });
  }
  const amountMinor = Math.round(Number(amountInput) * 100);
  if (!Number.isSafeInteger(amountMinor) || amountMinor < 100) {
    return NextResponse.json({ error: "Enter a donation amount of at least KES 1." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail)) {
    return NextResponse.json({ error: "Enter a valid email address for your Paystack receipt." }, { status: 400 });
  }

  const amount = amountMinor / 100;
  const reference = `sd_${crypto.randomUUID().replace(/-/g, "")}`;
  const admin = getSupabaseAdminClient();
  const { error: insertError } = await admin.from("serve_donations").insert({
    donor_name: donorName || null,
    donor_email: donorEmail,
    amount,
    currency: "KES",
    paystack_reference: reference,
    status: "pending",
  });

  if (insertError) {
    return NextResponse.json({ error: "Could not start your donation. Please try again." }, { status: 500 });
  }

  const callbackUrl = process.env.NODE_ENV === "production"
    ? "https://serve.adventskool.co.ke/donate/success"
    : new URL("/serve/donate/success", request.nextUrl.origin).toString();

  try {
    const result = await initializeTransaction({
      email: donorEmail,
      amountKobo: amountMinor,
      reference,
      callbackUrl,
      metadata: { type: "serve_donation" },
    });

    if (result.reference !== reference) {
      throw new Error("Paystack returned a different donation reference.");
    }

    return NextResponse.json(
      { authorizationUrl: result.authorizationUrl, reference, amount },
      { status: 201 },
    );
  } catch (error) {
    const { error: updateError } = await admin
      .from("serve_donations")
      .update({ status: "failed" })
      .eq("paystack_reference", reference)
      .eq("status", "pending");
    if (updateError) {
      console.error("[serve donations] Could not mark failed checkout:", updateError.message);
    }
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not start your donation." },
      { status: 502 },
    );
  }
}

export async function GET(request: NextRequest) {
  const authorization = await requireAdmin(request);
  if ("response" in authorization) return authorization.response;

  const searchParams = request.nextUrl.searchParams;
  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "25");
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
    return NextResponse.json({ error: "Choose a valid donation page." }, { status: 400 });
  }

  const { data, error, count } = await getSupabaseAdminClient()
    .from("serve_donations")
    .select("id,donor_name,donor_email,amount,currency,status,paystack_reference,created_at,paid_at", { count: "exact" })
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .range((page - 1) * pageSize, page * pageSize - 1);

  if (error) return NextResponse.json({ error: "Could not load SERVE donations." }, { status: 500 });
  const total = count ?? 0;
  return NextResponse.json({
    donations: data ?? [],
    page,
    pageSize,
    total,
    totalPages: Math.ceil(total / pageSize),
  });
}
