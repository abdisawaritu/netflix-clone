import { useContext } from "react";
import { MyListContext, TrailerContext } from "./context.js";

/** { items, has(movie), toggle(movie) } - persisted in localStorage. */
export function useMyList() {
  const ctx = useContext(MyListContext);
  if (!ctx) throw new Error("useMyList must be used inside <AppProviders>");
  return ctx;
}

/** Returns openTrailer(movie) - opens the trailer modal for a movie/tv item. */
export function useTrailer() {
  const ctx = useContext(TrailerContext);
  if (!ctx) throw new Error("useTrailer must be used inside <AppProviders>");
  return ctx;
}
