import "server-only";

const YOUTUBE_API_URL = "https://www.googleapis.com/youtube/v3";
const SERVE_YOUTUBE_HANDLE = "serveifsaved";

export interface ServeYouTubeVideo {
  id: string;
  title: string;
  publishedAt: string;
}

type YouTubeFeedErrorReason = "not_configured" | "unavailable";

export class ServeYouTubeFeedError extends Error {
  constructor(readonly reason: YouTubeFeedErrorReason) {
    super("Could not load the SERVE YouTube feed.");
    this.name = "ServeYouTubeFeedError";
  }
}

interface ChannelListResponse {
  items?: Array<{
    contentDetails?: {
      relatedPlaylists?: {
        uploads?: string;
      };
    };
  }>;
}

interface PlaylistItemsResponse {
  items?: Array<{
    snippet?: {
      publishedAt?: string;
      title?: string;
      resourceId?: {
        videoId?: string;
      };
    };
  }>;
}

async function fetchYouTubeData<T>(endpoint: string, params: URLSearchParams): Promise<T> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    throw new ServeYouTubeFeedError("not_configured");
  }

  params.set("key", apiKey);

  let response: Response;
  try {
    response = await fetch(`${YOUTUBE_API_URL}/${endpoint}?${params.toString()}`, {
      next: { revalidate: 3600 },
    });
  } catch {
    throw new ServeYouTubeFeedError("unavailable");
  }

  if (!response.ok) {
    throw new ServeYouTubeFeedError("unavailable");
  }

  try {
    return (await response.json()) as T;
  } catch {
    throw new ServeYouTubeFeedError("unavailable");
  }
}

export async function getLatestServeYouTubeVideos(): Promise<ServeYouTubeVideo[]> {
  const channelParams = new URLSearchParams({
    part: "contentDetails",
    forHandle: SERVE_YOUTUBE_HANDLE,
  });
  const channelResponse = await fetchYouTubeData<ChannelListResponse>("channels", channelParams);
  const uploadsPlaylistId = channelResponse.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
  if (!uploadsPlaylistId) {
    throw new ServeYouTubeFeedError("unavailable");
  }

  const playlistParams = new URLSearchParams({
    part: "snippet",
    playlistId: uploadsPlaylistId,
    maxResults: "12",
  });
  const playlistResponse = await fetchYouTubeData<PlaylistItemsResponse>("playlistItems", playlistParams);

  return (playlistResponse.items ?? [])
    .flatMap((item) => {
      const id = item.snippet?.resourceId?.videoId;
      if (!id || !/^[\w-]{11}$/.test(id)) {
        return [];
      }

      return [{
        id,
        title: item.snippet?.title || "SERVE* If Saved video",
        publishedAt: item.snippet?.publishedAt || "",
      }];
    })
    .slice(0, 6);
}
