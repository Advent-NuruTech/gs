import Link from "next/link";
import { Download } from "lucide-react";

import {
  FUNDAMENTAL_PRINCIPLES_DOC_1872,
  type FundamentalPrinciplesDoc,
} from "@/lib/serve/fundamental-principles";
import { FUNDAMENTAL_PRINCIPLES_DOC_1889 } from "@/lib/serve/fundamental-principles-1889";

const docs: FundamentalPrinciplesDoc[] = [
  FUNDAMENTAL_PRINCIPLES_DOC_1872,
  FUNDAMENTAL_PRINCIPLES_DOC_1889,
];

function DocSection({ doc }: { doc: FundamentalPrinciplesDoc }) {
  const pdfHref = `/api/doctrine/fundamental-principles/pdf?year=${doc.year}`;
  const downloadName = `fundamental-principles-${doc.year}.pdf`;

  return (
    <article aria-label={`Fundamental Principles ${doc.year}`} className="border-t border-white/15 pt-8 first:border-0 first:pt-0">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <span className="inline-flex w-fit items-center justify-center rounded-xl bg-[#a5ff00] px-4 py-2 font-serif text-xl font-bold text-[#06182b]">
          {doc.year}
        </span>
        <div className="min-w-0">
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">{doc.title}</h2>
          <p className="mt-1 leading-6 text-white/65">{doc.subtitle}</p>
        </div>
      </header>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <a
          href={pdfHref}
          download={downloadName}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#a5ff00] px-5 py-3 text-sm font-bold text-[#06182b] transition hover:bg-[#baff36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5ff00]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download PDF
        </a>
        <span className="max-w-sm text-xs leading-5 text-white/55">
          A clean, text-based PDF you can save and read anywhere.
        </span>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 border-l-4 border-l-[#a5ff00] bg-white/5 p-5 sm:p-6">
        {doc.preamble.map((paragraph) => (
          <p key={paragraph} className="mb-3 last:mb-0 text-sm leading-7 text-white/80">{paragraph}</p>
        ))}
        {doc.leadIn ? <p className="mt-3 font-semibold italic text-white">{doc.leadIn}</p> : null}
      </div>

      <h3 className="mt-9 text-2xl font-black">The Propositions</h3>
      <ol className="mt-3">
        {doc.propositions.map((principle) => (
          <li key={principle.numeral} className="grid gap-2 border-t border-white/10 py-5 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-4">
            <span className="font-serif text-lg font-bold tracking-wide text-[#a5ff00]" aria-hidden="true">
              {principle.numeral}
            </span>
            <div className="space-y-3">
              {principle.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-7 text-white/80">{paragraph}</p>
              ))}
            </div>
          </li>
        ))}
      </ol>

      {doc.closing ? (
        <blockquote className="mt-5 rounded-2xl border-l-4 border-l-[#a5ff00] bg-white/5 p-5 sm:p-6">
          <p className="font-serif text-lg italic leading-7 text-white/85">{doc.closing.text}</p>
          <cite className="mt-3 block text-sm font-bold not-italic text-[#a5ff00]">{doc.closing.cite}</cite>
        </blockquote>
      ) : null}

      <p className="mt-6 border-t border-white/10 pt-5 text-xs leading-5 text-white/50">{doc.source}</p>
    </article>
  );
}

export default function FundamentalPrinciplesPage() {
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
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <p className="mb-6 inline-flex rounded-full border border-[#a5ff00]/40 bg-[#a5ff00]/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-[#a5ff00]">
            Our faith
          </p>
          <h1 className="text-5xl font-black tracking-tight sm:text-7xl">Fundamental <span className="text-[#a5ff00]">Principles</span></h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75 sm:text-xl">
            Historic declarations of the fundamental principles taught and practiced by Seventh-day Adventists, presented in their 1872 form and as revised in 1889.
          </p>
        </div>
      </section>

      <section className="bg-[#0788dc] px-5 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-4xl space-y-12">
          {docs.map((doc) => <DocSection key={doc.year} doc={doc} />)}
          <div className="rounded-3xl bg-[#06182b] p-7 sm:p-9">
            <p className="text-sm font-bold uppercase tracking-[.2em] text-[#a5ff00]">Continue your study</p>
            <h2 className="mt-3 text-2xl font-black sm:text-3xl">Put conviction into commitment</h2>
            <p className="mt-4 leading-7 text-white/70">Read the baptismal vows and explore the Seven Pillars of the SERVE* If Saved journey.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/serve/baptismal-vows" className="rounded-full bg-[#a5ff00] px-5 py-3 font-bold text-[#06182b] hover:bg-[#baff36]">Baptismal vows</Link>
              <Link href="/serve/seven-pillars" className="rounded-full border border-white/30 px-5 py-3 font-bold hover:border-[#a5ff00] hover:text-[#a5ff00]">Seven Pillars</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
