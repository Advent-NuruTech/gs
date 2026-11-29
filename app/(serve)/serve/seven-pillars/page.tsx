import type { Metadata } from "next";

import SevenPillarsPage from "@/components/serve/sevenpillars";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import type { ServePillarEntry } from "@/lib/serve/types";

export const dynamic = "force-dynamic";

const pageUrl = "https://serve.adventskool.co.ke/seven-pillars";
const pageDescription = "Explore the Seven Pillars of faith taught in the SERVE* If Saved Bible-study journey.";

export const metadata: Metadata = {
  title: "The Seven Pillars",
  description: pageDescription,
  alternates: { canonical: pageUrl },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "SERVE* If Saved",
    title: "The Seven Pillars | SERVE* If Saved",
    description: pageDescription,
    url: pageUrl,
  },
};

export default async function SevenPillarsRoute() {
  const { data, error } = await getSupabaseAdminClient()
    .from("serve_seven_pillars")
    .select("id,pillar_number,title,description,published,created_at,updated_at")
    .eq("published", true)
    .order("pillar_number", { ascending: true });

  return (
    <SevenPillarsPage
      initialPillars={(data ?? []) as ServePillarEntry[]}
      initialError={error ? "The Seven Pillars could not be loaded right now." : ""}
    />
  );
}
