import { useCallback, useEffect, useState } from "react";
import { movieInstance } from "../utility/MovieInstance.js";
import { hasImage } from "../utility/movieMeta.js";

const initialState = (rows) =>
  Object.fromEntries(rows.map((r) => [r.key, { status: "loading", items: [] }]));

/**
 * Loads several TMDB lists in parallel.
 * Uses allSettled so ONE failing request only affects its own row.
 * `rows` must be a stable reference (define it at module level).
 * Returns { data: { [key]: { status: "loading" | "ready" | "error", items } }, retry }.
 */
export default function useRows(rows) {
  const [data, setData] = useState(() => initialState(rows));
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      const results = await Promise.allSettled(
        rows.map((row) => movieInstance.get(row.url)),
      );
      if (cancelled) return;

      setData(
        Object.fromEntries(
          rows.map((row, i) => {
            const result = results[i];
            if (result.status === "rejected") {
              console.error(`Failed to load "${row.title}":`, result.reason?.message);
              return [row.key, { status: "error", items: [] }];
            }
            const items = (result.value.data.results ?? [])
              .map((m) => ({ ...m, media_type: m.media_type ?? row.mediaType ?? "movie" }))
              .filter((m) => (m.media_type === "movie" || m.media_type === "tv") && hasImage(m));
            return [row.key, { status: "ready", items }];
          }),
        ),
      );
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [rows, attempt]);

  const retry = useCallback(() => {
    setData(initialState(rows));
    setAttempt((a) => a + 1);
  }, [rows]);

  return { data, retry };
}
