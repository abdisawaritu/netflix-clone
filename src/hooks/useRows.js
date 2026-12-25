import { useCallback, useEffect, useRef, useState } from "react";
import { movieInstance } from "../utility/MovieInstance.js";
import { hasImage } from "../utility/movieMeta.js";

const initialState = (rows) =>
  Object.fromEntries(rows.map((r) => [r.key, { status: "loading", items: [] }]));

// Tag each result with its media type (only /trending/all sends one) and drop
// anything that has no artwork or isn't a movie/series, since the cards have
// nothing to render for those.
const normalize = (results, row) =>
  (results ?? [])
    .map((m) => ({ ...m, media_type: m.media_type ?? row.mediaType ?? "movie" }))
    .filter((m) => (m.media_type === "movie" || m.media_type === "tv") && hasImage(m));

/**
 * Loads several TMDB lists in parallel.
 * Uses allSettled so ONE failing request only affects its own row.
 * `rows` must be a stable reference (define it at module level).
 *
 * Returns { data: { [key]: { status: "loading" | "ready" | "error", items } }, retry }.
 * Call retry(key) to reload a single row, or retry() to reload all of them.
 */
export default function useRows(rows) {
  const [data, setData] = useState(() => initialState(rows));
  const [attempt, setAttempt] = useState(0);
  // Guards the retry path, which resolves outside the effect's own lifetime.
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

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
            return [row.key, { status: "ready", items: normalize(result.value.data.results, row) }];
          }),
        ),
      );
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [rows, attempt]);

  // Reloading one row costs one request; reloading the page's eight rows to
  // recover a single failure costs eight, and throws away rows that are fine.
  const retry = useCallback(
    async (key) => {
      const row = rows.find((r) => r.key === key);
      if (!row) {
        setData(initialState(rows));
        setAttempt((a) => a + 1);
        return;
      }

      setData((prev) => ({ ...prev, [row.key]: { status: "loading", items: [] } }));
      try {
        const res = await movieInstance.get(row.url);
        if (!alive.current) return;
        setData((prev) => ({
          ...prev,
          [row.key]: { status: "ready", items: normalize(res.data.results, row) },
        }));
      } catch (error) {
        console.error(`Retry failed for "${row.title}":`, error?.message);
        if (!alive.current) return;
        setData((prev) => ({ ...prev, [row.key]: { status: "error", items: [] } }));
      }
    },
    [rows],
  );

  return { data, retry };
}
