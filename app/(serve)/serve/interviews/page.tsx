import type { Metadata } from "next";
import Link from "next/link";

import { Music2, Youtube } from "lucide-react";

export const metadata: Metadata = {
  title: "Stories & Interviews",
  description:
    "Upcoming and past conversations about practical Christianity, Christian testimony and Christian entrepreneurship.",
  alternates: { canonical: "https://serve.adventskool.co.ke/interviews" },
  robots: { index: true, follow: true },
};

const socialLinks = [
  {
    label: "YouTube",
    href: "https://youtube.com/@serveifsaved?si=0WpmAvPWUsDNLHIR",
    icon: Youtube,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@egw.quotes.014222?_r=1&_t=ZS-9Bntj6xiuBk",
    icon: Music2,
  },
];

export default function ServeInterviewsPage() {
  return (
    <main className="min-h-screen bg-[#06182b] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#06182b]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/serve" className="leading-none">
            <span className="text-3xl font-black tracking-tight text-[#a5ff00]">SERVE*</span>
            <span className="ml-1 block text-sm font-bold text-white">*if saved</span>
          </Link>
          <Link
            href="/serve/register"
            className="rounded-full bg-[#a5ff00] px-5 py-2.5 text-sm font-bold text-[#06182b]"
          >
            Book an interview
          </Link>
        </div>
      </header>

      <section className="px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-black uppercase tracking-[.2em] text-[#a5ff00]">
            Stories of faith in action
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight sm:text-7xl">
            Conversations that show Christian life in practice
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75 sm:text-xl">
            We know that many are serving faithfully in silence. We document
            journeys, testimonies and Christian entrepreneurship to restore the
            knowledge of the only true God and His Son, Jesus Christ.
          </p>
        </div>
      </section>

      <section className="bg-[#06182b] px-5 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl bg-[#06182b] p-7 text-white sm:p-10">
              <p className="text-sm font-black uppercase tracking-[.18em] text-[#a5ff00]">
                Upcoming interviews
              </p>
              <h2 className="mt-3 text-3xl font-black">Our next conversations</h2>
              <p className="mt-5 leading-7 text-white/75">
                Interview announcements will appear here as conversations are
                confirmed. Follow SERVE on YouTube and TikTok for the latest
                invitations and release updates.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-sm font-bold hover:border-[#a5ff00] hover:text-[#a5ff00]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {label}
                  </a>
                ))}
              </div>
            </article>

            <article className="rounded-3xl bg-white p-7 text-[#06182b] sm:p-10">
              <p className="text-sm font-black uppercase tracking-[.18em] text-[#0788dc]">
                Past stories
              </p>
              <h2 className="mt-3 text-3xl font-black">Our interview archive</h2>
              <p className="mt-5 leading-7 text-[#06182b]/75">
                Published interviews will be collected here after each
                conversation is released, making every testimony easier to
                find and share.
              </p>
              <p className="mt-5 rounded-2xl border border-[#06182b]/10 bg-[#0788dc]/10 px-5 py-4 font-bold">
                New stories are coming soon.
              </p>
            </article>
          </div>

          <article className="mt-6 grid gap-8 rounded-3xl border border-[#06182b]/10 bg-white p-7 text-[#06182b] sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[.18em] text-[#0788dc]">
                Would you like us to have a conversation with you?
              </p>
              <h2 className="mt-3 text-3xl font-black">
                Let us capture your story
              </h2>
              <p className="mt-4 max-w-3xl leading-7 text-[#06182b]/75">
                Tell the world what you have been doing. It does not have to be
                big. All big things start small.
              </p>
              <p className="mt-4 font-bold">Reach us: +254 142 225 233</p>
            </div>
            <Link
              href="/serve/register"
              className="inline-flex justify-center rounded-full bg-[#06182b] px-7 py-4 font-black text-[#a5ff00]"
            >
              Book an interview
            </Link>
          </article>

          <div className="mt-8 text-center">
            <p className="mx-auto max-w-3xl text-lg font-bold leading-8">
              Subscribe, like, comment and share, so these stories can reach
              someone who truly needs them.
            </p>
            <p className="mx-auto mt-4 max-w-3xl leading-7 text-white/75">
              If you have tasted the word of life, you cannot keep it to
              yourself. You must share it, in every way you can.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
