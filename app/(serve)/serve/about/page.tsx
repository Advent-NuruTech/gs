import type { Metadata } from "next";
import Link from "next/link";

import ServeTeamSection from "@/components/serve/ServeTeamSection";
import { getServeTeamMembers } from "@/lib/serve/team-data";

export const dynamic = "force-dynamic";

const pageUrl = "https://serve.adventskool.co.ke/about";
const pageDescription =
  "Learn about SERVE* If Saved, our 40-study Bible journey, and meet the people serving the mission.";

export const metadata: Metadata = {
  title: "About SERVE* If Saved",
  description: pageDescription,
  alternates: { canonical: pageUrl },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "SERVE* If Saved",
    title: "About SERVE* If Saved",
    description: pageDescription,
    url: pageUrl,
  },
  twitter: {
    card: "summary",
    title: "About SERVE* If Saved",
    description: pageDescription,
  },
};

export default async function ServeAboutPage() {
  const { members, error } = await getServeTeamMembers(true);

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
          <p className="mb-6 inline-flex rounded-full border border-[#a5ff00]/40 bg-[#a5ff00]/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-[#a5ff00]">
            Our mission
          </p>
          <h1 className="text-5xl font-black tracking-tight sm:text-7xl">About <span className="text-[#a5ff00]">SERVE*</span></h1>
          <p className="mt-6 max-w-3xl text-xl font-bold leading-relaxed sm:text-2xl">
            40 Studies. 4 Months. One Foundation.
          </p>
          <p className="mt-5 max-w-2xl leading-7 text-white/70">
            A Scripture-first journey to understand what we believe, why we believe it, and how to live and share it.
          </p>
        </div>
      </section>

      <section className="bg-[#0788dc] px-5 py-16 text-[#06182b] sm:py-20">
        <div className="mx-auto max-w-5xl space-y-14">
          <section aria-labelledby="serve-about-foundation">
            <p className="text-sm font-black uppercase tracking-[.2em] text-white">Why SERVE* If Saved</p>
            <h2 id="serve-about-foundation" className="mt-3 text-3xl font-black leading-tight sm:text-5xl">First be rooted. Then be ready to serve.</h2>
            <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-white/90">
              <p className="font-bold text-white">Every Christian is born into the kingdom as a missionary.</p>
              <p>If you have tasted the word of life, you cannot keep it to yourself. You must share it, in every way you can.</p>
              <p>
                But how can people believe without hearing, and how can they hear without a preacher? Faith comes by hearing, and hearing by the word of God. Before you serve, you must first hear, be convicted by present truth, and be found standing in the kingdom.
              </p>
              <p className="font-bold text-white">You cannot preach a gospel that has not saved you.</p>
              <p>
                Someone who wants to rescue a drowning person from a fast current must first stand on firm ground. That is the purpose of this series: <strong className="text-white">to plant your feet.</strong>
              </p>
            </div>
          </section>

          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-black">What is SERVE* If Saved?</h2>
              <p className="mt-4 leading-7 text-[#06182b]/75">
                SERVE* If Saved is a mission to teach present truth through <strong>40 Bible studies over 4 months.</strong>
              </p>
              <p className="mt-4 leading-7 text-[#06182b]/75">
                It is inspired by Christ&apos;s 40 days of fasting before He began His public ministry. He prepared before He served, and so should we. Each study counts as one day of that journey, so 40 studies make up the 40 days.
              </p>
            </article>
            <article className="rounded-2xl bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-black">What you will learn</h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-[#06182b]/75">
                <li>Each study covers one truth and builds a foundation for a life committed to present truth.</li>
                <li>We move from biblical teaching to practical application so students can rightly divide the word of truth.</li>
                <li>As you water others, you are watered yourself and equipped for every good work.</li>
              </ul>
            </article>
            <article className="rounded-2xl bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-black">Who will teach you</h2>
              <p className="mt-4 leading-7 text-[#06182b]/75">
                Students learn from ministers around the world who are experienced in gospel ministry.
              </p>
            </article>
            <article className="rounded-2xl bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-black">Be part of the journey</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-[#06182b]/75">
                <li><strong>As a student</strong>, to learn and be grounded.</li>
                <li><strong>As a teacher</strong>, to share what God has given you.</li>
                <li><strong>As a partner or sponsor</strong>, to keep this work going.</li>
              </ul>
              <Link href="/serve/register" className="mt-5 inline-flex rounded-full bg-[#06182b] px-5 py-3 font-bold text-[#a5ff00] hover:bg-[#0b2947]">
                Book an interview
              </Link>
            </article>
          </div>

          <ServeTeamSection initialMembers={members} initialError={error} />

          <div className="rounded-3xl bg-[#06182b] p-7 text-white sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[.2em] text-[#a5ff00]">Keep exploring</p>
            <h2 className="mt-3 text-3xl font-black">Study. Live. Serve.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/70">
              Build a firm foundation through our study timetable, the Seven Pillars, and the historic Fundamental Principles.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/serve/timetable" className="rounded-full bg-[#a5ff00] px-5 py-3 font-bold text-[#06182b] hover:bg-[#baff36]">Study timetable</Link>
              <Link href="/serve/seven-pillars" className="rounded-full border border-white/30 px-5 py-3 font-bold hover:border-[#a5ff00] hover:text-[#a5ff00]">Seven Pillars</Link>
              <Link href="/serve/fundamental-principles" className="rounded-full border border-white/30 px-5 py-3 font-bold hover:border-[#a5ff00] hover:text-[#a5ff00]">Fundamental principles</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
