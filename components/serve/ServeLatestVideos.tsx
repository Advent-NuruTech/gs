import Link from "next/link";
import StatusCard from "@/components/ui/StatusCard";
import {
  getLatestServeYouTubeVideos,
  ServeYouTubeFeedError,
  type ServeYouTubeVideo,
} from "@/lib/serve/youtube";

const SERVE_YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@serveifsaved";

export default async function ServeLatestVideos() {
  let videos: ServeYouTubeVideo[];
  try {
    videos = await getLatestServeYouTubeVideos();
  } catch (error) {
    if (!(error instanceof ServeYouTubeFeedError)) {
      throw error;
    }

    return (
      <section aria-labelledby="serve-latest-videos-title" className="bg-[#06182b] px-5 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-[#a5ff00]">From our channel</p>
          <h2 id="serve-latest-videos-title" className="mt-3 text-3xl font-black sm:text-5xl">
            Latest videos
          </h2>
          <StatusCard
            kind={error.reason === "not_configured" ? "warning" : "error"}
            title={error.reason === "not_configured" ? "The video feed is not configured" : "Latest videos are temporarily unavailable"}
            description="Visit the SERVE* If Saved YouTube channel to watch our latest stories."
            actions={
              <a
                href={SERVE_YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noreferrer"
                className="font-bold underline"
              >
                Open YouTube channel
              </a>
            }
            className="mt-6"
          />
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="serve-latest-videos-title" className="bg-[#06182b] px-5 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.2em] text-[#a5ff00]">From our channel</p>
            <h2 id="serve-latest-videos-title" className="mt-3 text-3xl font-black sm:text-5xl">
              Latest videos
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/70">
              Watch the newest stories and conversations from SERVE* If Saved.
            </p>
          </div>
          <a
            href={SERVE_YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#a5ff00]/60 px-5 py-3 font-bold text-[#a5ff00] transition hover:bg-[#a5ff00] hover:text-[#06182b]"
          >
            Visit our YouTube channel <span aria-hidden>→</span>
          </a>
        </div>

        {videos.length ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <article key={video.id} className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[.04]">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                  title={`Play ${video.title}`}
                  className="aspect-video w-full"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
                <div className="p-5">
                  <h3 className="break-words text-lg font-bold leading-snug">{video.title}</h3>
                  {video.publishedAt ? (
                    <p className="mt-2 text-sm text-white/60">
                      Published {new Date(video.publishedAt).toLocaleDateString("en-KE", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        timeZone: "UTC",
                      })}
                    </p>
                  ) : null}
                  <Link
                    href={`https://www.youtube.com/watch?v=${video.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex font-bold text-[#a5ff00] hover:underline"
                  >
                    Watch on YouTube <span aria-hidden className="ml-2">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <StatusCard
            kind="info"
            title="No videos published yet"
            description="New SERVE* If Saved videos will appear here."
            className="mt-6"
          />
        )}
      </div>
    </section>
  );
}
