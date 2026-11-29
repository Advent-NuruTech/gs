"use client";

import { useCallback, useEffect, useState } from "react";

import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import type { ServePillarEntry } from "@/lib/serve/types";

export function useServePillars(initialPillars: ServePillarEntry[], initialError: string) {
  const [pillars, setPillars] = useState(initialPillars);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(initialError);
  const [refreshKey, setRefreshKey] = useState(0);

  const reload = useCallback(() => {
    setError("");
    setLoading(true);
    setRefreshKey((current) => current + 1);
  }, []);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    let active = true;

    const loadPillars = async () => {
      const { data, error: queryError } = await supabase
        .from("serve_seven_pillars")
        .select("id,pillar_number,title,description,published,created_at,updated_at")
        .eq("published", true)
        .order("pillar_number", { ascending: true });

      if (!active) return;
      if (queryError) {
        setError(queryError.message);
      } else {
        setPillars((data ?? []) as ServePillarEntry[]);
        setError("");
      }
      setLoading(false);
    };

    void loadPillars();
    const channel = supabase
      .channel("serve-public-seven-pillars")
      .on("postgres_changes", { event: "*", schema: "public", table: "serve_seven_pillars_revisions" }, () => {
        void loadPillars();
      })
      .subscribe((status: string) => {
        if (status === "CHANNEL_ERROR" && active) {
          setError("Live Seven Pillars updates are temporarily unavailable. Reload the page to check for changes.");
        }
      });

    return () => {
      active = false;
      void supabase.removeChannel(channel);
    };
  }, [refreshKey]);

  return { pillars, loading, error, reload };
}
