import { useEffect, useMemo, useState } from "react";
import { MyListContext, TrailerContext } from "./context.js";
import TrailerModal from "../components/TrailerModal/TrailerModal";
import { itemKey } from "../utility/movieMeta.js";

const STORAGE_KEY = "netflix-clone:my-list";

// Store only what the cards need, not the whole TMDB payload.
const slim = (m) => ({
  id: m.id,
  media_type: m.media_type ?? "movie",
  title: m.title,
  name: m.name,
  overview: m.overview,
  poster_path: m.poster_path,
  backdrop_path: m.backdrop_path,
  genre_ids: m.genre_ids,
  release_date: m.release_date,
  first_air_date: m.first_air_date,
  vote_average: m.vote_average,
});

function loadList() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function AppProviders({ children }) {
  const [items, setItems] = useState(loadList);
  const [trailerItem, setTrailerItem] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage full or blocked (private mode) - the list just won't persist */
    }
  }, [items]);

  const myList = useMemo(
    () => ({
      items,
      has: (m) => items.some((i) => itemKey(i) === itemKey(m)),
      toggle: (m) =>
        setItems((prev) =>
          prev.some((i) => itemKey(i) === itemKey(m))
            ? prev.filter((i) => itemKey(i) !== itemKey(m))
            : [slim(m), ...prev],
        ),
    }),
    [items],
  );

  return (
    <MyListContext.Provider value={myList}>
      <TrailerContext.Provider value={setTrailerItem}>
        {children}
        {trailerItem && (
          <TrailerModal
            key={itemKey(trailerItem)}
            item={trailerItem}
            onClose={() => setTrailerItem(null)}
          />
        )}
      </TrailerContext.Provider>
    </MyListContext.Provider>
  );
}
