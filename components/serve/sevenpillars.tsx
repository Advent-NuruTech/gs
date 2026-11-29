"use client";

import Link from "next/link";

import Button from "@/components/ui/Button";
import StatusCard from "@/components/ui/StatusCard";
import ServeLoadingScreen from "@/components/serve/ServeLoadingScreen";
import ServeStudyDescription from "@/components/serve/ServeStudyDescription";
import { useServePillars } from "@/hooks/useServePillars";
import type { ServePillarEntry } from "@/lib/serve/types";

export default function SevenPillarsPage({
  initialPillars,
  initialError = "",
}: {
  initialPillars: ServePillarEntry[];
  initialError?: string;
}) {
  const { pillars, loading, error, reload } = useServePillars(initialPillars, initialError);

  if (loading) return <ServeLoadingScreen />;

  return (
    <main className="min-h-screen bg-[#06182b] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#06182b]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/serve" className="leading-none">
            <span className="text-3xl font-black tracking-tight text-[#a5ff00]">SERVE*</span>
            <span className="ml-1 block text-sm font-bold text-white">*if saved</span>
          </Link>
          <Link href="/serve" className="rounded-full border border-white/20 px-5 py-2 text-sm font-bold hover:border-[#a5ff00] hover:text-[#a5ff00]">
            Home
          </Link>
        </div>
      </header>

      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,#06182b_10%,rgba(6,24,43,.94)_55%,rgba(6,24,43,.65)),url('/images/serve/bible.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-[#06182b]" />
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#a5ff00]/40 bg-[#a5ff00]/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-[#a5ff00]">
            Our faith
          </p>
          <h1 className="text-5xl font-black tracking-tight sm:text-7xl">
            The <span className="text-[#a5ff00]">Seven Pillars</span>
          </h1>
          <p className="mt-6 max-w-2xl text-xl font-bold leading-relaxed sm:text-2xl">
            Seven foundational themes for a life rooted in Scripture and ready to serve.
          </p>
          <p className="mt-5 max-w-xl leading-7 text-white/65">
            Explore the beliefs that shape the SERVE* If Saved learning journey. Each pillar can be opened up with a detailed description and supporting study.
          </p>
        </div>
      </section>

      <section className="bg-[#0788dc] px-5 py-16 text-[#06182b] sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10">
            <p className="text-sm font-black uppercase tracking-[.2em] text-white">Foundations of faith</p>
            <h2 className="mt-3 text-3xl font-black sm:text-5xl">Pillars of our faith</h2>
          </div>

          {error ? (
            <StatusCard
              kind="error"
              title="The Seven Pillars could not be loaded"
              description={error}
              actions={<Button size="sm" onClick={reload}>Retry</Button>}
              className="mb-5"
            />
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <article key={pillar.id} className="group min-w-0 rounded-2xl border border-[#06182b]/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#06182b] text-lg font-black text-[#a5ff00] transition group-hover:bg-[#a5ff00] group-hover:text-[#06182b]">
                    {pillar.pillar_number.toString().padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-black uppercase tracking-widest text-[#0788dc]">Pillar {pillar.pillar_number}</p>
                    <h3 className="mt-2 break-words text-lg font-bold leading-6 text-[#06182b]">{pillar.title}</h3>
                    {pillar.description ? (
                      <ServeStudyDescription
                        id={`pillar-${pillar.id}`}
                        title={pillar.title}
                        description={pillar.description}
                        className="mt-2 text-[#06182b]/70"
                      />
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {!error && pillars.length === 0 ? (
            <StatusCard kind="info" title="The Seven Pillars are being prepared" description="Please check back soon." className="mt-4" />
          ) : null}

          <div className="mt-12 rounded-3xl bg-[#06182b] p-8 text-white sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[.2em] text-[#a5ff00]">Continue your study</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Faith that leads to commitment</h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/70">
              Explore the historic Fundamental Principles and consider the commitments expressed in the baptismal vows.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/serve/baptismal-vows" className="rounded-full bg-[#a5ff00] px-6 py-3 font-extrabold text-[#06182b] hover:bg-[#baff36]">Baptismal vows</Link>
              <Link href="/serve/fundamental-principles" className="rounded-full border border-white/30 px-6 py-3 font-bold hover:border-[#a5ff00] hover:text-[#a5ff00]">Fundamental principles</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
