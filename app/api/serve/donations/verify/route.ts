import { NextRequest, NextResponse } from "next/server";

import { fulfillServeDonation } from "@/lib/serve/donations";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const reference = request.nextUrl.searchParams.get("reference") ?? "";
  if (!/^sd_[0-9a-f]{32}$/i.test(reference)) {
    return NextResponse.json({ error: "Invalid donation reference." }, { status: 400 });
  }

  try {
    const result = await fulfillServeDonation(reference);
    const statusCode = result.ok ? 200 : result.status === "failed" ? 400 : result.found ? 202 : 404;
    return NextResponse.json(result, { status: statusCode });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not verify this donation." },
      { status: 500 },
    );
  }
}
