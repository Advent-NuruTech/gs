"use client";

import { useCallback, useEffect, useState } from "react";

import Button from "@/components/ui/Button";
import StatusCard from "@/components/ui/StatusCard";

interface ServeDonation {
  id: string;
  donor_name: string | null;
  donor_email: string;
  amount: number;
  currency: string;
  status: "pending" | "success" | "failed";
  paystack_reference: string;
  created_at: string;
  paid_at: string | null;
}

interface DonationPage {
  donations: ServeDonation[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

async function requestDonations(page: number) {
  const response = await fetch(`/api/serve/donations?page=${page}&pageSize=25`);
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error ?? "Could not load SERVE donations.");
  return payload as DonationPage;
}

function formatKes(amount: number) {
  return new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES" }).format(amount);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-KE", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

export default function ServeDonationManager() {
  const [page, setPage] = useState<DonationPage | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await requestDonations(pageNumber);
      setPage(result);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load SERVE donations.");
    } finally {
      setLoading(false);
    }
  }, [pageNumber]);

  useEffect(() => {
    const timer = window.setTimeout(() => void reload(), 0);
    return () => window.clearTimeout(timer);
  }, [reload]);

  return (
    <section className="space-y-5" aria-labelledby="serve-donations-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="serve-donations-heading" className="text-xl font-bold text-slate-950 dark:text-white">SERVE donations</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">Voluntary ministry support, recorded after Paystack confirms payment.</p>
        </div>
        <Button variant="secondary" size="sm" onClick={() => void reload()} disabled={loading}>Refresh</Button>
      </div>

      {loading ? <StatusCard kind="loading" title="Loading SERVE donations" /> : null}
      {error ? <StatusCard kind="error" title="Donations could not be loaded" description={error} actions={<Button size="sm" onClick={() => void reload()}>Retry</Button>} /> : null}
      {!loading && !error && page && page.total === 0 ? (
        <StatusCard kind="info" title="No donations recorded yet" description="Completed and in-progress donations will appear here." />
      ) : null}
      {!loading && !error && page && page.donations.length > 0 ? (
        <>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Showing {(page.page - 1) * page.pageSize + 1}–{Math.min(page.page * page.pageSize, page.total)} of {page.total} donation records.
          </p>
          <ol className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-700 dark:bg-slate-900">
            {page.donations.map((donation) => (
              <li key={donation.id} className="grid min-w-0 gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                <div className="min-w-0">
                  <p className="break-words font-semibold text-slate-950 dark:text-white">
                    {donation.donor_name || "Supporter"} <span className="font-normal">· {formatKes(Number(donation.amount))}</span>
                  </p>
                  <p className="break-all text-sm text-slate-600 dark:text-slate-300">{donation.donor_email}</p>
                  <p className="mt-1 break-all text-xs text-slate-500 dark:text-slate-400">Ref: {donation.paystack_reference}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {donation.status === "success" && donation.paid_at ? `Paid ${formatDate(donation.paid_at)}` : `Started ${formatDate(donation.created_at)}`}
                  </p>
                </div>
                <span className={`w-fit rounded-full px-3 py-1 text-xs font-bold capitalize ${
                  donation.status === "success"
                    ? "bg-emerald-100 text-emerald-900"
                    : donation.status === "pending"
                      ? "bg-amber-100 text-amber-900"
                      : "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200"
                }`}>
                  {donation.status === "success" ? "Paid" : donation.status}
                </span>
              </li>
            ))}
          </ol>
          {page.totalPages > 1 ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-600 dark:text-slate-300">Page {page.page} of {page.totalPages}</p>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" disabled={page.page <= 1 || loading} onClick={() => setPageNumber((current) => current - 1)}>Previous</Button>
                <Button variant="secondary" size="sm" disabled={page.page >= page.totalPages || loading} onClick={() => setPageNumber((current) => current + 1)}>Next</Button>
              </div>
            </div>
          ) : null}
        </>
      ) : null}
    </section>
  );
}
