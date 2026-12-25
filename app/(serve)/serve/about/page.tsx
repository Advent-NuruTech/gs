import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clapperboard,
  Globe2,
  HeartHandshake,
  Mic2,
  Quote,
  Sparkles,
  Users,
} from "lucide-react";

import ServeTeamSection from "@/components/serve/ServeTeamSection";
import ServeQuickNavigation from "@/components/serve/ServeQuickNavigation";
import { getServeTeamMembers } from "@/lib/serve/team-data";

export const dynamic = "force-dynamic";

const pageUrl = "https://serve.adventskool.co.ke/about";
const pageDescription =
  "Meet SERVE* If Saved, Africa's leading platform for present truth, honest Christian testimonies and studio conversations.";

export const metadata: Metadata = {
  title: "About SERVE* If Saved | Africa's Present Truth Studio",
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
    <main className="min-h-screen overflow-hidden bg-[#06182b] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#06182b]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:py-4">
          <Link href="/serve" className="flex items-center gap-3" aria-label="SERVE If Saved home">
            <div className="relative h-11 w-11 overflow-hidden rounded-full border border-[#a5ff00]/50">
              <Image
                src="/images/serve/servelogo.png"
                alt=""
                fill
                sizes="44px"
                className="object-cover"
              />
            </div>
            <div className="leading-none">
              <span className="block text-2xl font-black tracking-tight text-[#a5ff00]">SERVE*</span>
              <span className="-mt-0.5 block text-[11px] font-bold text-white/75">*if saved</span>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/serve"
              className="hidden rounded-full border border-white/20 px-5 py-2.5 text-sm font-bold transition hover:border-[#a5ff00] hover:text-[#a5ff00] sm:inline-flex"
            >
              Home
            </Link>
            <ServeQuickNavigation />
          </div>
        </div>
      </header>

      <section className="relative isolate border-b border-white/10">
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_78%_18%,rgba(165,255,0,.16),transparent_28%),radial-gradient(circle_at_20%_85%,rgba(7,136,220,.17),transparent_32%)]" />
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[44%] lg:block">
          <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#06182b] via-[#06182b]/35 to-transparent" />
          <Image
            src="/images/serve/mansiting with bible.jpg"
            alt="A Christian presenter sharing from the Bible"
            fill
            priority
            sizes="44vw"
            className="object-cover object-center"
          />
        </div>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#a5ff00]/35 bg-[#a5ff00]/10 px-4 py-2 text-xs font-black uppercase tracking-[.2em] text-[#a5ff00]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Africa&apos;s present truth studio
            </p>
            <h1 className="mt-7 text-5xl font-black leading-[.95] tracking-tight sm:text-7xl">
              We are saved by truth.
              <span className="mt-2 block text-[#a5ff00]">We serve by truth.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-xl font-bold leading-relaxed text-white sm:text-2xl">
              Present truth. Real people. Faith in action.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
              SERVE* If Saved is a Scripture-first interview and presentation studio documenting how the knowledge of God transforms lives, families, work and communities across Africa and beyond.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/serve/interviews"
                className="inline-flex items-center gap-2 rounded-full bg-[#a5ff00] px-6 py-3.5 font-black text-[#06182b] transition hover:-translate-y-0.5 hover:bg-[#baff36]"
              >
                Watch the stories
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/serve/register"
                className="inline-flex rounded-full border border-white/25 px-6 py-3.5 font-bold text-white transition hover:border-[#a5ff00] hover:text-[#a5ff00]"
              >
                Share your story
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8fc] px-5 py-16 text-[#06182b] sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_.72fr]">
            <div>
              <p className="text-sm font-black uppercase tracking-[.24em] text-[#0788dc]">Why we exist</p>
              <h2 className="mt-4 max-w-4xl text-4xl font-black leading-[1.05] sm:text-6xl">
                Truth must be received before truth can be served.
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-[#06182b]/65">
              Every Christian is called to share the light received—but faithful service begins with a firm foundation in Scripture and present truth.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {[
              {
                icon: BookOpen,
                number: "01",
                title: "Rooted in Scripture",
                copy: "We return to the Word of God, the sure source for belief, conviction and practical Christian living.",
              },
              {
                icon: Mic2,
                number: "02",
                title: "Honest conversations",
                copy: "We create a respectful studio where people can tell what they believe, how they were changed and how they now live.",
              },
              {
                icon: Globe2,
                number: "03",
                title: "Built to reach Africa",
                copy: "Through clear visual storytelling and digital distribution, we carry present truth beyond borders and generations.",
              },
            ].map(({ icon: Icon, number, title, copy }) => (
              <article
                key={title}
                className="group rounded-[2rem] border border-[#06182b]/10 bg-white p-7 shadow-[0_18px_60px_rgba(6,24,43,.07)] transition duration-300 hover:-translate-y-1 hover:border-[#0788dc]/30 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0788dc] text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-black text-[#0788dc]/35">{number}</span>
                </div>
                <h3 className="mt-8 text-2xl font-black">{title}</h3>
                <p className="mt-4 leading-7 text-[#06182b]/65">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden px-5 py-16 sm:py-24">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,#0788dc_0%,#0788dc_58%,#056cba_100%)]" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[60px] border-[#a5ff00]/10" />
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
            <div className="rounded-[2rem] border border-white/15 bg-[#06182b] p-7 sm:p-10">
              <Quote className="h-9 w-9 text-[#a5ff00]" aria-hidden="true" />
              <blockquote className="mt-6 text-2xl font-black leading-tight text-white sm:text-4xl">
                “Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.”
              </blockquote>
              <p className="mt-6 text-sm font-bold uppercase tracking-[.18em] text-[#a5ff00]">Matthew 5:16</p>
            </div>

            <div className="text-[#06182b]">
              <p className="text-sm font-black uppercase tracking-[.24em] text-white/80">Our standard</p>
              <h2 className="mt-4 text-4xl font-black leading-[1.05] sm:text-6xl">One message. Many lives. Eternal purpose.</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#06182b]/80">
                Our studio exists to present the knowledge of the only true God and His Son, Jesus Christ through stories that are honest, clear and lived in action.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {[
                  ["Real", "Christian stories"],
                  ["Scripture", "First in every story"],
                  ["Africa", "A continent-wide reach"],
                  ["Action", "Faith lived visibly"],
                ].map(([value, label]) => (
                  <div key={value} className="rounded-2xl bg-white/90 p-5">
                    <p className="text-xl font-black sm:text-2xl">{value}</p>
                    <p className="mt-1 text-xs font-bold text-[#06182b]/55 sm:text-sm">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#06182b] px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[.24em] text-[#a5ff00]">The studio experience</p>
              <h2 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">More than an interview.</h2>
            </div>
            <p className="max-w-md leading-7 text-white/60">
              Every conversation is designed to honour the person, the Scripture and the viewer.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[
              {
                icon: Clapperboard,
                title: "Present the testimony",
                copy: "We document conversion, restoration and practical service in a format that feels personal, credible and clear.",
              },
              {
                icon: HeartHandshake,
                title: "Serve the community",
                copy: "Our stories connect faith with family, work, ministry, creativity and responsible Christian leadership.",
              },
              {
                icon: Users,
                title: "Bring in many voices",
                copy: "Members, ministers, entrepreneurs and everyday believers contribute perspectives shaped by real experience.",
              },
              {
                icon: Globe2,
                title: "Carry the light onward",
                copy: "Digital formats and accessible resources help each conversation travel further, longer and into the next generation.",
              },
            ].map(({ icon: Icon, title, copy }) => (
              <article
                key={title}
                className="flex gap-5 rounded-[1.75rem] border border-white/10 bg-white/[.04] p-6 sm:p-8"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#a5ff00]/30 bg-[#a5ff00]/10 text-[#a5ff00]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-black sm:text-2xl">{title}</h3>
                  <p className="mt-3 leading-7 text-white/65">{copy}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16">
            <ServeTeamSection initialMembers={members} initialError={error} />
          </div>

          <div className="mt-16 rounded-[2rem] border border-[#a5ff00]/20 bg-[#a5ff00] p-7 text-[#06182b] sm:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-sm font-black uppercase tracking-[.22em] text-[#06182b]/60">Your story matters</p>
                <h2 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">Let your light shine through your story.</h2>
                <p className="mt-4 leading-7 text-[#06182b]/75">
                  Share what God has done in your life and help present truth reach someone who needs to hear it.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  href="/serve/register"
                  className="inline-flex items-center gap-2 rounded-full bg-[#06182b] px-6 py-3.5 font-black text-[#a5ff00]"
                >
                  Book an interview
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/serve/donate"
                  className="inline-flex rounded-full border border-[#06182b]/30 px-6 py-3.5 font-black"
                >
                  Support the studio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
