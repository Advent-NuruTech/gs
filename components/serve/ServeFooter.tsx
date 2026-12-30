import Link from "next/link";
import { ArrowUpRight, Instagram, Mail, MessageCircle, Music2, Phone, Youtube } from "lucide-react";
import { SERVE_USEFUL_WEBSITES } from "@/lib/serve/websites";

const SERVE_CONTACT_EMAIL = "ifsavedserve@gmail.com";

const usefulLinks = [
  { href: "/serve", label: "SERVE* If Saved home" },
  { href: "/serve/about", label: "About SERVE and our team" },
  { href: "/serve/interviews", label: "Stories & interviews" },
  { href: "/serve/timetable", label: "Programme lineup" },
  { href: "/serve/seven-pillars", label: "Seven Pillars" },
  { href: "/serve/baptismal-vows", label: "Baptismal vows" },
  { href: "/serve/fundamental-principles", label: "Fundamental principles" },
  { href: "/serve/library", label: "Resources" },
  { href: "/serve/donate", label: "Support SERVE" },
  { href: "/serve/register", label: "Book an interview" },
];

const whatsappHref =
  "https://wa.me/254142225233?text=Hello%20SERVE%20If%20Saved%2C%20I%20found%20you%20from%20your%20website.";

const legalLinks = [
  { href: "/serve/terms", label: "Terms & Conditions" },
  { href: "/serve/privacy", label: "Privacy Policy" },
  { href: "/serve/cookies", label: "Cookies Policy" },
];

const socialLinks = [
  {
    label: "YouTube",
    icon: Youtube,
    className: "bg-[#ff0000] hover:bg-[#dc0000]",
    href: "https://youtube.com/@serveifsaved?si=0WpmAvPWUsDNLHIR",
  },
  {
    label: "TikTok",
    icon: Music2,
    className: "bg-[#010101] hover:bg-slate-800",
    href: "https://www.tiktok.com/@egw.quotes.014222?_r=1&_t=ZS-9Bntj6xiuBk",
  },
  {
    label: "Instagram",
    icon: Instagram,
    className: "bg-gradient-to-br from-violet-600 via-pink-600 to-amber-500 hover:opacity-90",
  },
  {
    label: "WhatsApp",
    icon: MessageCircle,
    className: "bg-[#25d366] hover:bg-[#1fb957]",
    href: whatsappHref,
  },
];

export default function ServeFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#06182b] px-5 py-10 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0">
            <p className="text-xl font-black text-[#a5ff00]">SERVE* If Saved</p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-white/65">
              Practical faith. Honest testimony. Lives restored.
            </p>
          </div>

          <nav aria-label="Useful links" className="min-w-0">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">Useful links</h2>
            <ul className="mt-4 space-y-3">
              {usefulLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/65 transition hover:text-[#a5ff00]">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://adventskool.co.ke/"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#a5ff00]/60 px-4 py-2 text-sm font-bold text-[#a5ff00] transition hover:bg-[#a5ff00] hover:text-[#06182b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5ff00]"
                >
                  Visit AdventSkool
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white/75">Useful websites</h3>
              <ul className="mt-3 space-y-3">
                {SERVE_USEFUL_WEBSITES.map((website) => (
                  <li key={website.href}>
                    <a
                      href={website.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-1 break-words text-sm text-white/65 transition hover:text-[#a5ff00]"
                    >
                      <span>{website.label}</span>
                      <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="tel:+254142225233"
                  className="inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-[#a5ff00]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  +254 142 225 233
                </a>
              </li>
              <li>
                <a
                  href="https://whatsapp.com/channel/0029Vb6ZCEgDp2Q1srU5ZU22"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-[#a5ff00]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  WhatsApp channel
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-sm text-white/55">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {SERVE_CONTACT_EMAIL ? (
                  <a
                    href={`mailto:${SERVE_CONTACT_EMAIL}`}
                    className="break-all transition hover:text-[#a5ff00]"
                  >
                    {SERVE_CONTACT_EMAIL}
                  </a>
                ) : (
                  <span>Email address coming soon</span>
                )}
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">Follow SERVE</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {socialLinks.map(({ label, icon: Icon, className, href }) => (
                href ? (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Follow SERVE on ${label}`}
                    aria-label={`Follow SERVE on ${label}`}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5ff00] ${className}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    key={label}
                    title={`${label} profile coming soon`}
                    aria-label={`${label} profile coming soon`}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-white opacity-60 ${className}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                )
              ))}
            </div>
            <p className="mt-3 text-xs text-white/50">Follow SERVE on YouTube and TikTok, or send us a WhatsApp message.</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/45">© {new Date().getFullYear()} SERVE* If Saved</p>
          <nav aria-label="Legal policies" className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-xs text-white/55 transition hover:text-[#a5ff00]">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
