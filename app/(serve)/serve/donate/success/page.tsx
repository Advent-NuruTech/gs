"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

import Button from "@/components/ui/Button";
import StatusCard from "@/components/ui/StatusCard";

interface DonationVerification {
  ok: boolean;
  found: boolean;
  status: "success" | "failed" | "pending";
  amount?: number;
  error?: string;
  message?: string;
}

function formatKes(amount: number) {
  return new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES" }).format(amount);
}

function DonationSuccessContent() {
  const searchParams = useSearchParams();
  const reference = searchParams.get("reference") || searchParams.get("trxref");
  const [result, setResult] = useState<DonationVerification | null>(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    async function verify() {
      if (!reference) {
        setLoadError("A donation payment reference was not provided.");
        return;
      }
      try {
        const response = await fetch(`/api/serve/donations/verify?reference=${encodeURIComponent(reference)}`);
        const payload = await response.json() as DonationVerification;
        if (active) {
          if (response.status >= 500) setLoadError(payload.error ?? "Could not verify your donation.");
          else setResult(payload);
        }
      } catch {
        if (active) setLoadError("Could not verify your donation. Please try again in a moment.");
      }
    }
    void verify();
    return () => {
      active = false;
    };
  }, [reference]);

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#06182b] px-4 py-10 text-white">
      <section className="w-full max-w-2xl space-y-5 rounded-3xl border border-white/10 bg-white/[.04] p-6 text-center sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[.2em] text-[#a5ff00]">SERVE* If Saved</p>
        {loadError ? (
          <>
            <StatusCard kind="error" title="Donation verification is unavailable" description={loadError} />
            <Link href="/serve/donate"><Button variant="secondary">Return to donations</Button></Link>
          </>
        ) : !result ? (
          <StatusCard kind="loading" title="Confirming your payment with Paystack" description="This may take a moment." />
        ) : result.ok && result.status === "success" ? (
          <>
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#a5ff00]" aria-hidden="true" />
            <h1 className="text-3xl font-black">Thank you for supporting SERVE</h1>
            <p className="text-white/75">
              Your voluntary donation of {formatKes(result.amount ?? 0)} has been confirmed.
            </p>
            <Link href="/serve"><Button className="bg-[#a5ff00] text-[#06182b] hover:bg-[#baff36]">Return to SERVE</Button></Link>
          </>
        ) : result.found && result.status === "pending" ? (
          <>
            <StatusCard kind="info" title="Your payment is still being confirmed" description="If Paystack has accepted your payment, SERVE will record it once confirmation arrives. You can refresh this page shortly." />
            <Link href="/serve"><Button variant="secondary">Return to SERVE</Button></Link>
          </>
        ) : (
          <>
            <StatusCard kind="error" title="We could not confirm this donation" description="If your account was charged, contact SERVE with your payment reference so the team can check it." />
            <Link href="/serve/donate"><Button className="bg-[#a5ff00] text-[#06182b] hover:bg-[#baff36]">Try again</Button></Link>
          </>
        )}
      </section>
    </main>
  );
}

export default function ServeDonateSuccessPage() {
  return (
    <Suspense fallback={<main className="min-h-[70vh] bg-[#06182b] p-6"><StatusCard kind="loading" title="Loading payment confirmation" /></main>}>
      <DonationSuccessContent />
    </Suspense>
  );
}
