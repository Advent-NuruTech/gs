import { NextRequest, NextResponse } from "next/server";

import {
  buildFundamentalPrinciplesPdf,
  getFundamentalPrinciplesDoc,
} from "@/lib/serve/fundamental-principles-pdf";

export async function GET(request: NextRequest) {
  const year = request.nextUrl.searchParams.get("year");
  const doc = getFundamentalPrinciplesDoc(year);
  if (!doc) {
    return NextResponse.json({ error: "That edition of the Fundamental Principles is not available." }, { status: 404 });
  }

  const pdf = buildFundamentalPrinciplesPdf(doc);
  return new Response(Buffer.from(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="fundamental-principles-${doc.year}.pdf"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
