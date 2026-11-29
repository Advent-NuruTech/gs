import "server-only";

import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { verifyTransaction } from "@/lib/paystack/api";

export interface ServeDonationResult {
  found: boolean;
  ok: boolean;
  status: "success" | "failed" | "pending";
  amount?: number;
  message?: string;
}

export async function fulfillServeDonation(reference: string): Promise<ServeDonationResult> {
  const db = getSupabaseAdminClient();
  const { data: donation, error: lookupError } = await db
    .from("serve_donations")
    .select("id,amount,currency,status")
    .eq("paystack_reference", reference)
    .maybeSingle();

  if (lookupError) throw new Error(`Could not load SERVE donation: ${lookupError.message}`);
  if (!donation) {
    return { found: false, ok: false, status: "pending", message: "Donation record not found." };
  }

  const amount = Number(donation.amount);
  if (donation.status === "success") return { found: true, ok: true, status: "success", amount };
  if (donation.status === "failed") return { found: true, ok: false, status: "failed", amount };

  const verification = await verifyTransaction(reference);
  if (
    verification.reference !== reference ||
    verification.currency !== donation.currency ||
    verification.amount !== Math.round(amount * 100)
  ) {
    return {
      found: true,
      ok: false,
      status: "pending",
      amount,
      message: "Payment details do not match this donation. Contact SERVE if you were charged.",
    };
  }

  if (verification.status !== "success") {
    if (["failed", "abandoned", "reversed"].includes(verification.status)) {
      const { error: updateError } = await db
        .from("serve_donations")
        .update({ status: "failed" })
        .eq("id", donation.id)
        .eq("status", "pending");
      if (updateError) throw new Error(`Could not update SERVE donation: ${updateError.message}`);
      return { found: true, ok: false, status: "failed", amount };
    }
    return { found: true, ok: false, status: "pending", amount };
  }

  const { data: updated, error: updateError } = await db
    .from("serve_donations")
    .update({ status: "success", paid_at: verification.paidAt ?? new Date().toISOString() })
    .eq("id", donation.id)
    .eq("status", "pending")
    .select("status")
    .maybeSingle();

  if (updateError) throw new Error(`Could not record confirmed SERVE donation: ${updateError.message}`);
  if (updated?.status === "success") return { found: true, ok: true, status: "success", amount };

  const { data: current, error: currentError } = await db
    .from("serve_donations")
    .select("status")
    .eq("id", donation.id)
    .maybeSingle();
  if (currentError) throw new Error(`Could not confirm SERVE donation status: ${currentError.message}`);
  return current?.status === "success"
    ? { found: true, ok: true, status: "success", amount }
    : { found: true, ok: false, status: current?.status === "failed" ? "failed" : "pending", amount };
}
