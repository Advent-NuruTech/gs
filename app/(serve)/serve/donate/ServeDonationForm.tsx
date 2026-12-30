"use client";

import { FormEvent, useState } from "react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import StatusCard from "@/components/ui/StatusCard";
import { useAsyncAction } from "@/hooks/useAsyncAction";

interface DonationForm {
  amount: string;
  donorName: string;
  email: string;
}

async function startDonation(form: DonationForm) {
  const response = await fetch("/api/serve/donations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });
  const payload = await response.json();
  if (!response.ok || typeof payload.authorizationUrl !== "string") {
    throw new Error(payload.error ?? "Could not start your donation.");
  }
  return { authorizationUrl: payload.authorizationUrl };
}

const fieldClassName = "border-white/20 bg-[#06182b] text-white placeholder:text-white/40 focus:border-[#a5ff00] focus:ring-[#a5ff00]";

export default function ServeDonationForm() {
  const [form, setForm] = useState<DonationForm>({ amount: "", donorName: "", email: "" });
  const action = useAsyncAction({
    action: startDonation,
    onSuccess: ({ authorizationUrl }) => window.location.assign(authorizationUrl),
  });

  const update = (key: keyof DonationForm, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void action.run(form);
  };

  return (
    <>
      {action.errorMessage ? (
        <div className="mt-6">
          <StatusCard kind="error" title="Donation checkout could not start" description={action.errorMessage} />
        </div>
      ) : null}
      <form id="serve-donation-form" onSubmit={submit} className="mt-7 space-y-5 [&_label]:text-white/90">
        <Input
          id="serve-donation-amount"
          label="Donation amount (KES)"
          type="number"
          min="1"
          step="0.01"
          inputMode="decimal"
          required
          value={form.amount}
          onChange={(event) => update("amount", event.target.value)}
          className={fieldClassName}
          style={{ backgroundColor: "#06182b", color: "#fff", WebkitTextFillColor: "#fff" }}
        />
        <Input
          id="serve-donation-name"
          label="Name (optional)"
          autoComplete="name"
          maxLength={120}
          value={form.donorName}
          onChange={(event) => update("donorName", event.target.value)}
          className={fieldClassName}
          style={{ backgroundColor: "#06182b", color: "#fff", WebkitTextFillColor: "#fff" }}
        />
        <Input
          id="serve-donation-email"
          label="Email address"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          value={form.email}
          onChange={(event) => update("email", event.target.value)}
          className={fieldClassName}
          style={{ backgroundColor: "#06182b", color: "#fff", WebkitTextFillColor: "#fff" }}
        />
        <Button
          type="submit"
          loading={action.isLoading}
          loadingText="Connecting to Paystack..."
          className="hidden w-full bg-[#a5ff00] py-3 text-[#06182b] hover:bg-[#baff36] sm:inline-flex"
        >
          Continue to secure payment
        </Button>
      </form>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#06182b]/95 px-4 pt-3 pb-[max(env(safe-area-inset-bottom),0.75rem)] shadow-[0_-8px_24px_rgba(0,0,0,.2)] backdrop-blur sm:hidden">
        <Button
          form="serve-donation-form"
          type="submit"
          loading={action.isLoading}
          loadingText="Connecting to Paystack..."
          className="w-full bg-[#a5ff00] py-3 text-[#06182b] hover:bg-[#baff36]"
        >
          Continue to secure payment
        </Button>
      </div>
    </>
  );
}
