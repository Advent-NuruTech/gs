
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ServeImageCarousel from "@/components/serve/ServeImageCarousel";
import ServeLearningPath from "@/components/serve/ServeLearningPath";
import ServeLatestVideos from "@/components/serve/ServeLatestVideos";
import ServeQuickNavigation from "@/components/serve/ServeQuickNavigation";
import { SERVE_USEFUL_WEBSITES } from "@/lib/serve/websites";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SERVE* If Saved — Christian Stories & Interviews",
  description: "Practical Christianity, real testimonies and interviews about faith in the only true God.",
  alternates: { canonical: "https://serve.adventskool.co.ke/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "SERVE* If Saved",
    title: "SERVE* If Saved — Christian Stories & Interviews",
    description: "Practical Christianity, real testimonies and interviews about faith in the only true God.",
    url: "https://serve.adventskool.co.ke/",
  },
};

function ServeLogoText({
  size = "normal",
}: {
  size?: "normal" | "large";
}) {
  return (
    <div className="flex flex-col items-start leading-none">
      <span
        className={`font-black tracking-tight text-[#a5ff00] ${
          size === "large"
            ? "text-7xl sm:text-9xl"
            : "text-2xl sm:text-3xl"
        }`}
        style={{
          textShadow:
            "4px 5px 0px #06182b, -2px -2px 0px #06182b, 2px -2px 0px #06182b, -2px 2px 0px #06182b",
        }}
      >
        SERVE*
      </span>

      <span
        className={`font-bold text-white ${
          size === "large"
            ? "ml-2 text-2xl sm:text-4xl"
            : "ml-1 text-sm"
        }`}
      >
        *if saved
      </span>
    </div>
  );
}

export default function ServeIfSavedPage() {
  return (
    <main className="min-h-screen bg-[#06182b] text-white">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#06182b]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-4 sm:px-5">
          <a href="#" className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Image
              src="/images/serve/servelogo.png"
              alt="SERVE if saved logo"
              width={52}
              height={52}
              className="shrink-0 rounded-full object-cover"
            />

            <ServeLogoText />
          </a>

          <nav className="hidden items-center gap-8 text-sm text-white/75 md:flex">
            <Link href="/serve/about" className="hover:text-[#a5ff00]">
              About
            </Link>
            <Link href="/serve/interviews" className="hover:text-[#a5ff00]">
              Stories
            </Link>

            <a href="#journey" className="hover:text-[#a5ff00]">
              Programme lineup
            </a>

            <a href="#method" className="hover:text-[#a5ff00]">
              How it works
            </a>
            <Link href="/serve/timetable" className="hover:text-[#a5ff00]">
              Programme
            </Link>
            <Link href="/serve/library" className="hover:text-[#a5ff00]">
              Library
            </Link>
            <Link href="/serve/donate" className="hover:text-[#a5ff00]">
              Support SERVE
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-1">
            <Link
              href="/serve/register"
              className="whitespace-nowrap rounded-full bg-[#a5ff00] px-2.5 py-2 text-[11px] font-black text-[#06182b] transition hover:scale-[1.02] sm:px-5 sm:py-2.5 sm:text-sm"
            >
              <span className="sm:hidden">Book interview</span>
              <span className="hidden sm:inline">Book an interview</span>
            </Link>
            <ServeQuickNavigation />
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,#06182b_12%,rgba(6,24,43,.88)_48%,rgba(6,24,43,.2)),url('/images/serve/mansiting with bible.jpg')] bg-cover bg-center" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-[#06182b]" />

        <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-10 px-5 py-20 lg:grid-cols-[1.15fr_.85fr]">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#a5ff00]/40 bg-[#a5ff00]/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-[#a5ff00]">
              <span className="h-2 w-2 rounded-full bg-[#a5ff00]" />
              Stories of faith in action
            </div>

            {/* BRAND LOGO TEXT */}
            <div className="mb-6">
              <ServeLogoText size="large" />
            </div>

            <p className="mt-6 max-w-2xl text-xl font-medium leading-relaxed text-white/85 sm:text-2xl">
              Practical Christianity. Real testimonies. The knowledge of the
              only true God restored one story at a time.
            </p>

            <p className="mt-4 max-w-xl leading-7 text-white/65">
              We share the stories of people living practical Christianity,
              through faith in the only true God and His Son, Jesus Christ.
              Through conversations, we document their journeys, testimonies
              and Christian entrepreneurship.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
              href="/serve/timetable"
                className="inline-flex w-[calc(50%-0.5rem)] items-center justify-center rounded-full bg-[#a5ff00] px-3 py-3.5 text-center text-sm font-extrabold text-[#06182b] hover:bg-[#baff36] sm:w-auto sm:px-7 sm:py-4 sm:text-base"
              >
                View programme <span aria-hidden>→</span>
              </Link>

              <Link
                href="/serve/interviews"
                className="inline-flex w-[calc(50%-0.5rem)] items-center justify-center rounded-full border border-white/30 px-3 py-3.5 text-center text-sm font-bold hover:border-[#a5ff00] hover:text-[#a5ff00] sm:w-auto sm:px-7 sm:py-4 sm:text-base"
              >
                Watch stories
              </Link>

              <Link
                href="/serve/donate"
                className="inline-flex w-full items-center justify-center rounded-full border border-[#a5ff00]/60 px-5 py-3.5 text-sm font-bold text-[#a5ff00] hover:bg-[#a5ff00] hover:text-[#06182b] sm:w-auto sm:px-7 sm:py-4 sm:text-base"
              >
                Support SERVE
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 text-sm text-white/70">
              <div>
                <strong className="block text-2xl text-white">Real</strong>
                Christian stories
              </div>

              <div>
                <strong className="block text-2xl text-white">Faith</strong>
                In practical action
              </div>

              <div>
                <strong className="block text-2xl text-white">The Word</strong>
                At the centre
              </div>
            </div>
          </div>

          <ServeImageCarousel />
        </div>
      </section>

      <ServeLatestVideos />

      <section id="about" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-white/[.04] p-7 sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-[#a5ff00]">Our story</p>
          <h2 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">Practical faith. Honest conversations. One God.</h2>
          <p className="mt-5 max-w-2xl leading-7 text-white/70">
            Discover the mission behind SERVE* If Saved, meet the team, and learn how this Scripture-first journey prepares people to serve.
          </p>
          <Link href="/serve/about" className="mt-7 inline-flex rounded-full bg-[#a5ff00] px-6 py-3 font-extrabold text-[#06182b] transition hover:bg-[#baff36]">
            About SERVE and our team <span aria-hidden className="ml-2">→</span>
          </Link>
        </div>
      </section>

      <section className="bg-[#06182b] px-5 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-4xl">
            <p className="text-sm font-black uppercase tracking-[.2em] text-white">Catalyst to the mission</p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">
              Restoring the knowledge of the only true God
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/95">
              Our vision is to go through the whole world, showing conversion not only in word, but in action.
            </p>
            <blockquote className="mt-6 border-l-4 border-[#a5ff00] pl-5 text-lg font-bold">
              “Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.”
              <cite className="mt-2 block text-sm font-semibold text-white/70">Matthew 5:16</cite>
            </blockquote>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-[1fr_1fr_1fr]">
            <article className="rounded-3xl bg-white p-6 text-[#06182b] sm:p-8">
              <p className="text-sm font-black uppercase tracking-[.18em] text-[#0788dc]">Upcoming interviews</p>
              <h3 className="mt-3 text-2xl font-black">Conversations worth sharing</h3>
              <p className="mt-4 leading-7 text-[#06182b]/75">
                We are preparing honest conversations with people living practical Christianity and walking with the only true God.
              </p>
              <Link href="/serve/interviews" className="mt-6 inline-flex font-black text-[#0788dc]">
                View interviews <span aria-hidden className="ml-2">→</span>
              </Link>
            </article>

            <article className="rounded-3xl bg-[#06182b] p-6 text-white sm:p-8">
              <p className="text-sm font-black uppercase tracking-[.18em] text-[#a5ff00]">Invite us</p>
              <h3 className="mt-3 text-2xl font-black">Share your story</h3>
              <p className="mt-4 leading-7 text-white/75">
                Would you like us to have a conversation with you? Let us capture your story and tell the world what you have been doing.
              </p>
              <Link href="/serve/register" className="mt-6 inline-flex rounded-full bg-[#a5ff00] px-5 py-3 font-black text-[#06182b]">
                Book an interview
              </Link>
            </article>

            <article className="rounded-3xl bg-white p-6 text-[#06182b] sm:p-8">
              <p className="text-sm font-black uppercase tracking-[.18em] text-[#0788dc]">Help it reach</p>
              <h3 className="mt-3 text-2xl font-black">Support the work</h3>
              <p className="mt-4 leading-7 text-[#06182b]/75">
                Help improve our studio instruments and video quality so these stories can reach someone who truly needs them.
              </p>
              <Link href="/serve/donate" className="mt-6 inline-flex font-black text-[#0788dc]">
                Donate to SERVE <span aria-hidden className="ml-2">→</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      <ServeLearningPath />

      {/* METHOD */}
      <section id="method" className="mx-auto max-w-7xl px-5 py-24">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[.2em] text-[#a5ff00]">
              A conversation-first approach
            </p>

            <h2 className="text-4xl font-black sm:text-5xl">
              Hear. Document. Inspire.
            </h2>
          </div>

          <div className="space-y-5">
            {[
              "Invite people living practical Christianity into conversation.",
              "Document testimonies, journeys and Christian entrepreneurship.",
              "Present each story honestly and faithfully.",
              "Share it so others can see conversion in action.",
            ].map((step, i) => (
              <div
                key={step}
                className="flex gap-5 rounded-2xl border border-white/10 bg-white/[.04] p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#a5ff00] font-black text-[#06182b]">
                  {i + 1}
                </span>

                <p className="self-center text-white/80">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="useful-websites-title" className="bg-[#06182b] px-5 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-[#a5ff00]">More resources</p>
          <h2 id="useful-websites-title" className="mt-3 text-3xl font-black sm:text-5xl">
            Useful websites
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {SERVE_USEFUL_WEBSITES.map((website) => (
              <a
                key={website.href}
                href={website.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${website.label} (opens in a new tab)`}
                className="group flex min-w-0 items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[.04] p-6 transition hover:border-[#a5ff00]/60 hover:bg-white/[.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5ff00]"
              >
                <span className="min-w-0">
                  <span className="block break-words text-lg font-bold text-white">{website.label}</span>
                  <span className="mt-2 block break-all text-sm text-white/60">{website.href}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[#a5ff00] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* JOIN */}
      <section
        id="join"
        className="relative isolate overflow-hidden px-5 py-24 text-center"
      >
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(6,24,43,.92),rgba(6,24,43,.96)),url('/images/serve/mansiting with bible.jpg')] bg-cover bg-center" />

        <p className="text-sm font-bold uppercase tracking-[.2em] text-[#a5ff00]">
          Your story matters
        </p>

        <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-black sm:text-6xl">
          Let your light shine.
          <br />
          Share what God has done.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/70">
          It does not have to be big. All big things start small. Invite us to
          capture your story and help practical Christianity reach the world.
        </p>

        <Link
          href="/serve/register"
          className="mt-9 inline-block rounded-full bg-[#a5ff00] px-8 py-4 font-extrabold text-[#06182b]"
        >
          Book an interview <span aria-hidden>→</span>
        </Link>
      </section>

    </main>
  );
}
