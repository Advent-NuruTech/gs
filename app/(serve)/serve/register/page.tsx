"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import StatusCard from "@/components/ui/StatusCard";
import ServeInstallButton from "@/components/serve/ServeInstallButton";
import { useAsyncAction } from "@/hooks/useAsyncAction";

interface ApplicationForm {
  full_name: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  church: string;
  motivation: string;
  website: string;
}

const initialForm: ApplicationForm = {
  full_name: "",
  email: "",
  phone: "",
  country: "",
  city: "",
  church: "",
  motivation: "",
  website: "",
};

async function submitApplication(form: ApplicationForm) {
  const response = await fetch("/api/serve/applications", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error ?? "Your application could not be submitted.");
  return payload;
}

export default function ServeRegistrationPage() {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const action = useAsyncAction({
    action: submitApplication,
    onSuccess: () => {
      setForm(initialForm);
      setSubmitted(true);
    },
  });

  useEffect(() => {
    if (!submitted) return;
    const timeout = window.setTimeout(() => router.replace("/serve"), 15_000);
    return () => window.clearTimeout(timeout);
  }, [router, submitted]);

  const update = (key: keyof ApplicationForm, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void action.run(form);
  };

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#06182b] px-4 py-10 text-white sm:px-6">
        <section className="w-full max-w-2xl rounded-3xl border border-white/10 bg-white/[.04] p-6 text-center sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-[#a5ff00]">SERVE* If Saved</p>
          <h1 className="mt-4 text-3xl font-black sm:text-5xl">Thank you for reaching out!</h1>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-white/75">
            Your interview request has been received. The SERVE team will be in touch to explore your story and the next steps.
          </p>
          <p className="mt-4 text-sm text-white/55">You&apos;ll return to the SERVE homepage in 15 seconds.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/serve" className="rounded-full bg-[#a5ff00] px-6 py-3 font-bold text-[#06182b] hover:bg-[#baff36]">
              Back to homepage
            </Link>
            <Link href="/serve/timetable" className="rounded-full border border-white/30 px-6 py-3 font-bold hover:border-[#a5ff00] hover:text-[#a5ff00]">
              Explore programme
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#06182b] px-4 py-10 text-white sm:px-6 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/serve" className="inline-flex items-center gap-2 text-sm font-bold text-[#a5ff00] hover:underline">
            <span aria-hidden>←</span> SERVE* If Saved
          </Link>
          <ServeInstallButton compact />
        </div>

        <section className="mt-8 rounded-3xl border border-white/10 bg-white/[.04] p-5 shadow-2xl sm:p-9">
          <div className="mb-6 flex justify-center">
            <Image
              src="/images/serve/servelogo.png"
              alt="SERVE* If Saved logo"
              width={56}
              height={56}
              className="rounded-full object-cover"
            />
          </div>
          <p className="text-sm font-bold uppercase tracking-[.2em] text-[#a5ff00]">Tell the world what God has done</p>
          <h1 className="mt-3 text-3xl font-black sm:text-4xl">Book an interview</h1>
          <p className="mt-3 leading-7 text-white/70">
            Invite us to capture your Christian life, testimony or practical faith journey. It does not have to be big; all big things start small.
          </p>

          <div className="mt-6 space-y-3">
            {action.errorMessage ? <StatusCard kind="error" title="Interview request not submitted" description={action.errorMessage} /> : null}
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5 [&_label]:text-white/90">
            <Input
              id="serve-full-name"
              label="Full name"
              required
              minLength={2}
              maxLength={120}
              autoComplete="name"
              value={form.full_name}
              onChange={(event) => update("full_name", event.target.value)}
              className="border-white/20 bg-[#06182b] text-white placeholder:text-white/40 focus:border-[#a5ff00] focus:ring-[#a5ff00]"
              style={{ backgroundColor: "#06182b", color: "#fff", WebkitTextFillColor: "#fff" }}
            />
            <Input
              id="serve-email"
              label="Email address"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              className="border-white/20 bg-[#06182b] text-white placeholder:text-white/40 focus:border-[#a5ff00] focus:ring-[#a5ff00]"
              style={{ backgroundColor: "#06182b", color: "#fff", WebkitTextFillColor: "#fff" }}
            />
            <Input
              id="serve-phone"
              label="Phone number"
              type="tel"
              required
              minLength={7}
              maxLength={32}
              autoComplete="tel"
              value={form.phone}
              onChange={(event) => update("phone", event.target.value)}
              className="border-white/20 bg-[#06182b] text-white placeholder:text-white/40 focus:border-[#a5ff00] focus:ring-[#a5ff00]"
              style={{ backgroundColor: "#06182b", color: "#fff", WebkitTextFillColor: "#fff" }}
            />
            <Input
              id="serve-country"
              label="Country"
              required
              minLength={2}
              maxLength={100}
              autoComplete="country-name"
              value={form.country}
              onChange={(event) => update("country", event.target.value)}
              className="border-white/20 bg-[#06182b] text-white caret-[#a5ff00] placeholder:text-white/40 focus:border-[#a5ff00] focus:ring-[#a5ff00]"
              style={{ backgroundColor: "#06182b", color: "#fff", WebkitTextFillColor: "#fff" }}
            />
            <Input
              id="serve-city"
              label="Town or city"
              required
              minLength={2}
              maxLength={120}
              autoComplete="address-level2"
              value={form.city}
              onChange={(event) => update("city", event.target.value)}
              className="border-white/20 bg-[#06182b] text-white caret-[#a5ff00] placeholder:text-white/40 focus:border-[#a5ff00] focus:ring-[#a5ff00]"
              style={{ backgroundColor: "#06182b", color: "#fff", WebkitTextFillColor: "#fff" }}
            />
            <Input
              id="serve-church"
              label="Church or fellowship (optional)"
              maxLength={160}
              value={form.church}
              onChange={(event) => update("church", event.target.value)}
              placeholder="Enter your church or fellowship"
              autoComplete="organization"
              className="border-white/20 bg-[#06182b] text-white caret-[#a5ff00] placeholder:text-white/40 focus:border-[#a5ff00] focus:ring-[#a5ff00]"
              style={{ backgroundColor: "#06182b", color: "#fff", WebkitTextFillColor: "#fff" }}
            />
            <div className="flex flex-col gap-1.5 text-sm font-medium text-white/90">
              <label htmlFor="serve-motivation">Tell us about your story or conversation request</label>
              <textarea
                id="serve-motivation"
                rows={4}
                maxLength={1200}
                required
                placeholder="Share what you are doing, what God has taught you, or why you would like to be interviewed."
                value={form.motivation}
                onChange={(event) => update("motivation", event.target.value)}
                className="w-full rounded-md border border-white/20 bg-[#06182b] px-3 py-2 text-white outline-none transition placeholder:text-white/40 focus:border-[#a5ff00] focus:ring-2 focus:ring-[#a5ff00]"
              />
            </div>
            <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
              <label htmlFor="serve-website">Leave this field empty</label>
              <input
                id="serve-website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(event) => update("website", event.target.value)}
              />
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                type="submit"
                loading={action.isLoading}
                loadingText="Submitting..."
                className="bg-[#a5ff00] text-[#06182b] hover:bg-[#baff36]"
              >
                Book an interview
              </Button>
              <Link href="/serve/timetable" className="text-sm font-semibold text-white/70 hover:text-[#a5ff00]">
                View the programme lineup
              </Link>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
