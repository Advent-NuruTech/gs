import type { MetadataRoute } from "next";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://adventskool.co.ke").replace(/\/$/, "");
const serveSiteUrl = "https://serve.adventskool.co.ke";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    {
      url: serveSiteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...[
      { path: "/about", priority: 0.7 },
      { path: "/baptismal-vows", priority: 0.6 },
      { path: "/fundamental-principles", priority: 0.6 },
      { path: "/interviews", priority: 0.8 },
      { path: "/library", priority: 0.7 },
      { path: "/terms", priority: 0.3 },
      { path: "/privacy", priority: 0.3 },
      { path: "/cookies", priority: 0.3 },
      { path: "/donate", priority: 0.5 },
      { path: "/register", priority: 0.7 },
      { path: "/seven-pillars", priority: 0.7 },
      { path: "/timetable", priority: 0.8 },
    ].map(({ path, priority }) => ({
      url: `${serveSiteUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority,
    })),
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${siteUrl}/courses`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${siteUrl}/designs`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${siteUrl}/adventpay`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${siteUrl}/adventpay/terms`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.3,
    },
    {
      url: `${siteUrl}/adventpay/privacy`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.3,
    },
    {
      url: `${siteUrl}/tools`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    },
    {
      url: `${siteUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.3,
    },
    {
      url: `${siteUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.3,
    },
    {
      url: `${siteUrl}/cookies`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.3,
    },
  ];

  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  ) {
    return staticRoutes;
  }

  const { createServerClient } = await import("@supabase/ssr");
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "",
    {
      cookies: {
        getAll: () => [],
        setAll: () => {},
      },
    },
  );

  const { data: courses } = await supabase
    .from("courses")
    .select("id, updated_at")
    .eq("published", true);

  const courseRoutes =
    courses?.map((course) => ({
      url: `${siteUrl}/courses/${course.id}`,
      lastModified: course.updated_at ? new Date(course.updated_at) : new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })) ?? [];

  const { data: designs } = await supabase
    .from("designs")
    .select("id, updated_at")
    .eq("published", true);

  const designRoutes =
    designs?.map((design) => ({
      url: `${siteUrl}/designs/${design.id}`,
      lastModified: design.updated_at ? new Date(design.updated_at) : new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })) ?? [];

  let creatorRoutes: MetadataRoute.Sitemap = [];
  if (process.env.SUPABASE_SECRET_KEY) {
    const { createClient } = await import("@supabase/supabase-js");
    const admin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
      process.env.SUPABASE_SECRET_KEY ?? "",
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
    const { data: creators } = await admin
      .from("profiles")
      .select("handle, updated_at")
      .eq("role", "teacher")
      .in("creator_status", ["pending", "approved"])
      .not("handle", "is", null);
    creatorRoutes = (creators ?? []).map((creator) => ({
      url: `${siteUrl}/@${creator.handle}`,
      lastModified: creator.updated_at ? new Date(creator.updated_at) : new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));
  }

  return [...staticRoutes, ...courseRoutes, ...designRoutes, ...creatorRoutes];
}
