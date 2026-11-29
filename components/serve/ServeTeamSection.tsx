"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";

import StatusCard from "@/components/ui/StatusCard";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { formatContent } from "@/lib/utils/formatContent";
import { SERVE_TEAM_SOCIAL_LABELS, SERVE_TEAM_SOCIAL_PLATFORMS } from "@/lib/serve/team";
import type { ServeTeamGalleryImage, ServeTeamMember } from "@/lib/serve/types";

function TeamMemberCard({ member }: { member: ServeTeamMember }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const photos: { id: string; image_url: string; caption: string }[] = [
    { id: `profile-${member.id}`, image_url: member.profile_image_url, caption: `${member.name} profile photo` },
    ...member.gallery.map((image: ServeTeamGalleryImage) => ({
      id: image.id,
      image_url: image.image_url,
      caption: image.caption || `${member.name} photo`,
    })),
  ];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const socialLinks = SERVE_TEAM_SOCIAL_PLATFORMS
    .map((platform) => ({ platform, href: member.social_links?.[platform] }))
    .filter((link): link is { platform: typeof SERVE_TEAM_SOCIAL_PLATFORMS[number]; href: string } => Boolean(link.href));

  return (
    <>
      <article className="min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-white/[.04]">
        <button
          type="button"
          onClick={() => { setActiveIndex(0); setIsOpen(true); }}
          aria-label={`Open ${member.name}'s photo gallery`}
          className="block w-full overflow-hidden bg-[#06182b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5ff00]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={member.profile_image_url} alt={`${member.name}, ${member.role || "SERVE team member"}`} className="aspect-[4/3] w-full object-cover transition duration-300 hover:scale-[1.02]" />
        </button>
        <div className="min-w-0 p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#a5ff00]">SERVE team</p>
          <h3 className="mt-2 break-words text-2xl font-black">{member.name}</h3>
          {member.role ? <p className="mt-1 text-sm font-semibold text-white/65">{member.role}</p> : null}
          {member.description.trim() ? (
            <div
              className="prose-content mt-4 break-words text-sm leading-7 text-white/75"
              dangerouslySetInnerHTML={{ __html: formatContent(member.description) }}
            />
          ) : null}

          {socialLinks.length ? (
            <nav aria-label={`${member.name} social links`} className="mt-5 flex flex-wrap gap-2">
              {socialLinks.map(({ platform, href }) => (
                <a
                  key={platform}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-xs font-bold text-white/80 transition hover:border-[#a5ff00] hover:text-[#a5ff00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5ff00]"
                >
                  {SERVE_TEAM_SOCIAL_LABELS[platform]}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </nav>
          ) : null}

          <div className="mt-6 border-t border-white/10 pt-5">
            <div className="flex items-center justify-between gap-3">
              <h4 className="font-bold text-white">Photo gallery</h4>
              <span className="text-xs text-white/55">{photos.length} {photos.length === 1 ? "photo" : "photos"}</span>
            </div>
            <div
              role="region"
              aria-label={`${member.name} photo gallery. Scroll horizontally to browse.`}
              tabIndex={0}
              className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-2"
            >
              {photos.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => { setActiveIndex(index); setIsOpen(true); }}
                  aria-label={`Open photo ${index + 1} of ${photos.length} for ${member.name}`}
                  className="w-36 shrink-0 snap-start overflow-hidden rounded-xl border border-white/15 bg-[#06182b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5ff00]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.image_url} alt={photo.caption} className="aspect-[4/3] w-full object-cover" />
                  {photo.caption && index > 0 ? <span className="block truncate px-2 py-2 text-left text-xs text-white/70">{photo.caption}</span> : null}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => { setActiveIndex(0); setIsOpen(true); }}
              className="mt-2 text-sm font-bold text-[#a5ff00] underline underline-offset-2 hover:text-[#baff36]"
            >
              Open {member.name}&apos;s gallery
            </button>
          </div>
        </div>
      </article>

      <dialog
        ref={dialogRef}
        aria-label={`${member.name} photo gallery`}
        onClose={() => setIsOpen(false)}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto border-0 bg-[#06182b] p-0 text-white backdrop:bg-black/85"
      >
        <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col px-4 py-5 sm:px-8 sm:py-8">
          <header className="flex items-start justify-between gap-4 border-b border-white/15 pb-4">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#a5ff00]">SERVE team gallery</p>
              <h2 className="mt-1 break-words text-2xl font-black sm:text-3xl">{member.name}</h2>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} className="shrink-0 rounded-lg border border-white/30 px-4 py-2 text-sm font-bold hover:border-[#a5ff00] hover:text-[#a5ff00]">
              Close
            </button>
          </header>
          <div className="flex flex-1 items-center justify-center py-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photos[activeIndex]?.image_url} alt={photos[activeIndex]?.caption ?? member.name} className="max-h-[65dvh] max-w-full object-contain" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
            <p className="min-w-0 flex-1 break-words text-sm text-white/75" aria-live="polite">
              {photos[activeIndex]?.caption || `${member.name} — photo ${activeIndex + 1} of ${photos.length}`}
            </p>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex((index) => Math.max(0, index - 1))}
                className="rounded-full border border-white/30 px-4 py-2 text-sm font-bold enabled:hover:border-[#a5ff00] enabled:hover:text-[#a5ff00] disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={activeIndex === photos.length - 1}
                onClick={() => setActiveIndex((index) => Math.min(photos.length - 1, index + 1))}
                className="rounded-full border border-white/30 px-4 py-2 text-sm font-bold enabled:hover:border-[#a5ff00] enabled:hover:text-[#a5ff00] disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
          {photos.length > 1 ? (
            <div className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-2" aria-label={`${member.name} gallery thumbnails`}>
              {photos.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-current={index === activeIndex ? "true" : undefined}
                  aria-label={`View photo ${index + 1} of ${photos.length}`}
                  className={`w-28 shrink-0 snap-start overflow-hidden rounded-lg border-2 ${index === activeIndex ? "border-[#a5ff00]" : "border-white/15"}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.image_url} alt="" className="aspect-[4/3] w-full object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </dialog>
    </>
  );
}

export default function ServeTeamSection({
  initialMembers,
  initialError = "",
}: {
  initialMembers: ServeTeamMember[];
  initialError?: string;
}) {
  const [members, setMembers] = useState(initialMembers);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(initialError);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    let active = true;

    const reload = async () => {
      setRefreshing(true);
      try {
        const response = await fetch("/api/serve/team", { cache: "no-store" });
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error ?? "Could not refresh the SERVE team.");
        if (active) {
          setMembers(payload.members as ServeTeamMember[]);
          setError("");
        }
      } catch (caught) {
        if (active) setError(caught instanceof Error ? caught.message : "Could not refresh the SERVE team.");
      } finally {
        if (active) setRefreshing(false);
      }
    };

    const channel = supabase
      .channel("serve-public-team")
      .on("postgres_changes", { event: "*", schema: "public", table: "serve_team_revisions" }, () => {
        void reload();
      })
      .subscribe((status: string) => {
        if (status === "CHANNEL_ERROR" && active) {
          setError("Live team updates are temporarily unavailable. Reload the page to check for changes.");
        }
      });

    return () => {
      active = false;
      void supabase.removeChannel(channel);
    };
  }, []);

  return (
    <section id="team" className="scroll-mt-24" aria-labelledby="serve-team-title">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[.2em] text-[#a5ff00]">The people behind the mission</p>
          <h2 id="serve-team-title" className="mt-2 text-3xl font-black sm:text-5xl">Our team</h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-white/60">Meet the people serving through the SERVE* If Saved Bible-study journey.</p>
      </div>

      {refreshing ? <StatusCard kind="loading" title="Updating the SERVE team" className="mb-4" /> : null}
      {error ? <StatusCard kind="warning" title="Some team details may be out of date" description={error} className="mb-4" /> : null}
      {members.length ? (
        <div className="grid min-w-0 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {members.map((member) => <TeamMemberCard key={member.id} member={member} />)}
        </div>
      ) : !error ? (
        <StatusCard kind="info" title="Our team profiles are coming soon" description="Please check back to meet the SERVE team." />
      ) : null}
    </section>
  );
}
