import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

import { fulfillByReference } from "@/lib/paystack/fulfill";
import { fulfillDesignOrder } from "@/lib/designs/fulfill";
import { fulfillAdventPayInvoice } from "@/lib/advent-pay/invoices";
import { fulfillServeDonation } from "@/lib/serve/donations";

export const runtime = "nodejs";

const secretKey = process.env.PAYSTACK_SECRET_KEY ?? "";

// Paystack webhook — the authoritative fulfillment trigger. Validates the
// x-paystack-signature (HMAC SHA512 of the raw body) before acting.
export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-paystack-signature") ?? "";

  const expected = crypto.createHmac("sha512", secretKey).update(rawBody).digest("hex");
  if (!signature || signature.length !== expected.length) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  }
  const valid = crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  if (!valid) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  }

  let event: { event?: string; data?: { reference?: string } };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const reference = event.data?.reference;
  if (event.event === "charge.success" && reference) {
    try {
      if (reference.startsWith("ap_")) {
        const result = await fulfillAdventPayInvoice(reference);
        // A just-created phone prompt can very rarely receive its event before
        // its reference update commits. Returning a non-2xx response lets
        // Paystack retry rather than leaving a successful payment pending.
        if (!result.ok && result.status !== "void") throw new Error(result.message ?? "Payment was not settled.");
      } else if (reference.startsWith("sd_")) {
        const result = await fulfillServeDonation(reference);
        if (!result.ok) throw new Error(result.message ?? "SERVE donation was not confirmed.");
      } else if (reference.startsWith("dz_")) {
        await fulfillDesignOrder(reference);
      } else {
        await fulfillByReference(reference);
      }
    } catch (error) {
      console.error("[paystack webhook] fulfillment error:", (error as Error).message);
      return NextResponse.json({ error: "Payment fulfillment failed; retry requested." }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}
