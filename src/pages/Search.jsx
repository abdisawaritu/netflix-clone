import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import styles from "./Pages.module.css";
import PosterGrid from "../components/PosterGrid/PosterGrid";
import { movieInstance } from "../utility/MovieInstance.js";
import { hasImage } from "../utility/movieMeta.js";

const Search = () => {
  const [params] = useSearchParams();
  const q = (params.get("q") ?? "").trim();
  // Results are tagged with the query that produced them, so "loading" can be
  // derived (no synchronous setState inside the effect).
  const [result, setResult] = useState({ query: null, items: [], failed: false });

  useEffect(() => {
    if (!q) return;
    let cancelled = false;

    movieInstance
      .get("/search/multi", { params: { query: q, include_adult: false } })
      .then((res) => {
        if (cancelled) return;
        const items = (res.data.results ?? []).filter(
          (m) => (m.media_type === "movie" || m.media_type === "tv") && hasImage(m),
        );
        setResult({ query: q, items, failed: false });
      })
      .catch(() => {
        if (!cancelled) setResult({ query: q, items: [], failed: true });
      });

    return () => {
      cancelled = true;
    };
  }, [q]);

  const loading = Boolean(q) && result.query !== q;

  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>{q ? `Results for "${q}"` : "Search"}</h1>

      {!q && (
        <p className={styles.message}>
          Use the search icon in the header to look up movies and TV shows.
        </p>
      )}
      {loading && <p className={styles.message}>Searching...</p>}
      {!loading && q && result.failed && (
        <p className={styles.message} role="alert">
          Couldn&apos;t complete the search. Check your connection and try again.
        </p>
      )}
      {!loading && q && !result.failed && result.items.length === 0 && (
        <p className={styles.message}>
          No titles match &quot;{q}&quot;. Try a different spelling or a shorter search.
        </p>
      )}
      {!loading && q && !result.failed && result.items.length > 0 && (
        <PosterGrid items={result.items} />
      )}
    </div>
  );
};

export default Search;
