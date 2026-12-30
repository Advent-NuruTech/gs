import type { Metadata } from "next";
import Image from "next/image";
import { CreditCard, ShieldCheck, Smartphone } from "lucide-react";

import ServeDonationForm from "./ServeDonationForm";

export const metadata: Metadata = {
  title: "Support SERVE",
  description: "Help SERVE improve its studio, instruments and video quality.",
  alternates: { canonical: "https://serve.adventskool.co.ke/donate" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "SERVE* If Saved",
    title: "Support SERVE* If Saved",
    description: "Support better studio equipment and video production for Christian testimonies.",
    url: "https://serve.adventskool.co.ke/donate",
  },
};

export default function ServeDonatePage() {
  return (
    <main className="min-h-screen bg-[#06182b] px-4 pt-10 pb-28 text-white sm:px-6 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <section className="mt-5 rounded-3xl border border-white/10 bg-white/[.04] p-5 shadow-2xl sm:p-9">
          <div className="mb-6 flex justify-center">
            <Image
              src="/images/serve/servelogo.png"
              alt="SERVE* If Saved logo"
              width={56}
              height={56}
              className="rounded-full object-cover"
            />
          </div>
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[.2em] text-[#a5ff00]">Voluntary support</p>
            <h1 className="mt-3 text-3xl font-black sm:text-4xl">Support the SERVE ministry</h1>
            <p className="mt-3 leading-7 text-white/75">
              Your voluntary gift helps us provide better instruments for the studio and improve the equipment used to produce our presentations and interviews.
            </p>
            <p className="mt-3 text-sm leading-6 text-white/60">
              Payments are securely handled by Paystack. An email address is needed for checkout and your payment receipt.
            </p>
          </div>
          <ServeDonationForm />
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-3 py-2 text-xs font-semibold text-white/80">
              <CreditCard className="h-4 w-4 text-[#a5ff00]" aria-hidden="true" />
              Card
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-3 py-2 text-xs font-semibold text-white/80">
              <Smartphone className="h-4 w-4 text-[#a5ff00]" aria-hidden="true" />
              Mobile money
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-3 py-2 text-xs font-semibold text-white/80">
              <ShieldCheck className="h-4 w-4 text-[#a5ff00]" aria-hidden="true" />
              Secure Paystack checkout
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}
