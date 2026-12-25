// Small helpers that turn a raw TMDB result into display values.

const GENRES = {
  // movie + tv genres (TMDB ids are stable)
  12: "Adventure", 14: "Fantasy", 16: "Animation", 18: "Drama", 27: "Horror",
  28: "Action", 35: "Comedy", 36: "History", 37: "Western", 53: "Thriller",
  80: "Crime", 99: "Documentary", 878: "Science Fiction", 9648: "Mystery",
  10402: "Music", 10749: "Romance", 10751: "Family", 10752: "War",
  10770: "TV Movie", 10759: "Action & Adventure", 10762: "Kids", 10763: "News",
  10764: "Reality", 10765: "Sci-Fi & Fantasy", 10766: "Soap", 10767: "Talk",
  10768: "War & Politics",
};

const IMAGE_BASE = "https://image.tmdb.org/t/p";
const RECENT_DAYS = 90;
// Captured once at module load so components stay pure.
const NOW = Date.now();

export const imageUrl = (path, size = "w500") =>
  path ? `${IMAGE_BASE}/${size}${path}` : null;

// Width buckets TMDB serves for a card-sized image. A phone showing ~2 cards
// across only needs the smallest one, so let the browser pick instead of
// sending every device the 500px file.
const CARD_WIDTHS = [342, 500, 780];

export const imageSrcSet = (path) =>
  path
    ? CARD_WIDTHS.map((w) => `${IMAGE_BASE}/w${w}${path} ${w}w`).join(", ")
    : undefined;

export const hasImage = (item) => Boolean(item?.backdrop_path || item?.poster_path);

export const getMediaType = (item) => item?.media_type ?? "movie";

export const itemKey = (item) => `${getMediaType(item)}-${item.id}`;

// Prefer the English (localised) name; original_name can be in another script.
export const getTitle = (item) =>
  item?.title || item?.name || item?.original_title || item?.original_name || "";

const getDate = (item) => item?.release_date || item?.first_air_date || "";

export const getYear = (item) => getDate(item).slice(0, 4);

export const getTypeLabel = (item) => (getMediaType(item) === "tv" ? "TV Series" : "Movie");

export const getGenres = (item, max = 3) =>
  (item?.genre_ids ?? []).map((id) => GENRES[id]).filter(Boolean).slice(0, max);

export const isRecent = (item) => {
  const date = Date.parse(getDate(item));
  if (Number.isNaN(date)) return false;
  const ageDays = (NOW - date) / 86_400_000;
  return ageDays >= 0 && ageDays <= RECENT_DAYS;
};

export const truncate = (text, max) =>
  text && text.length > max ? `${text.slice(0, max).trimEnd()}...` : text;
