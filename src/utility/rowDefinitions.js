import requests, { languageRequest } from "./requestUrls.js";

// Each row: { key, title, url, mediaType }.
// mediaType is the fallback for endpoints whose results don't carry a
// `media_type` field (everything except /trending/all).

export const HOME_ROWS = [
  { key: "trending", title: "Netflix Trending", url: requests.fetchTrending },
  {
    key: "originals",
    title: "Popular on Netflix",
    url: requests.fetchNetflixOriginals,
    mediaType: "tv",
  },
  { key: "topRated", title: "Top Rated", url: requests.fetchTopRatedMovies },
  { key: "action", title: "Action", url: requests.fetchActionMovies },
  { key: "comedy", title: "Comedy", url: requests.fetchComedyMovies },
  { key: "horror", title: "Horror", url: requests.fetchHorrorMovies },
  { key: "romance", title: "Romance", url: requests.fetchRomanceMovies },
  { key: "docs", title: "Documentaries", url: requests.fetchDocumentaries },
];

export const TV_ROWS = [
  { key: "popular", title: "Popular TV Shows", url: requests.fetchPopularTv, mediaType: "tv" },
  { key: "topRated", title: "Top Rated TV Shows", url: requests.fetchTopRatedTv, mediaType: "tv" },
  { key: "originals", title: "Netflix Originals", url: requests.fetchNetflixOriginals, mediaType: "tv" },
  { key: "drama", title: "Drama", url: requests.fetchTvDrama, mediaType: "tv" },
  { key: "comedy", title: "Comedy", url: requests.fetchTvComedy, mediaType: "tv" },
  { key: "animation", title: "Animation", url: requests.fetchTvAnimation, mediaType: "tv" },
  { key: "scifi", title: "Sci-Fi & Fantasy", url: requests.fetchTvSciFi, mediaType: "tv" },
  { key: "crime", title: "Crime", url: requests.fetchTvCrime, mediaType: "tv" },
];

export const MOVIE_ROWS = [
  { key: "popular", title: "Popular Movies", url: requests.fetchPopularMovies },
  { key: "topRated", title: "Top Rated", url: requests.fetchTopRatedMovies },
  { key: "action", title: "Action", url: requests.fetchActionMovies },
  { key: "comedy", title: "Comedy", url: requests.fetchComedyMovies },
  { key: "horror", title: "Horror", url: requests.fetchHorrorMovies },
  { key: "romance", title: "Romance", url: requests.fetchRomanceMovies },
  { key: "docs", title: "Documentaries", url: requests.fetchDocumentaries },
];

export const LATEST_ROWS = [
  { key: "trending", title: "Trending This Week", url: requests.fetchTrending },
  { key: "nowPlaying", title: "Now Playing in Theaters", url: requests.fetchNowPlaying },
  { key: "upcoming", title: "Coming Soon", url: requests.fetchUpcoming },
  { key: "airingToday", title: "TV Airing Today", url: requests.fetchAiringToday, mediaType: "tv" },
  { key: "onTheAir", title: "TV On The Air", url: requests.fetchOnTheAir, mediaType: "tv" },
];

const LANGUAGES = [
  ["hi", "Hindi"],
  ["es", "Spanish"],
  ["ko", "Korean"],
  ["ja", "Japanese"],
  ["fr", "French"],
  ["de", "German"],
  ["it", "Italian"],
  ["pt", "Portuguese"],
];

export const LANGUAGE_ROWS = LANGUAGES.map(([code, name]) => ({
  key: code,
  title: `${name} Movies`,
  url: languageRequest(code),
}));
