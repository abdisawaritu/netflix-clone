// Endpoint paths only. The API key and language are added once, centrally,
// by the axios instance in MovieInstance.js.
const requests = {
  // Home
  fetchTrending: "/trending/all/week",
  fetchNetflixOriginals: "/discover/tv?with_networks=213",
  fetchTopRatedMovies: "/movie/top_rated",
  fetchActionMovies: "/discover/movie?with_genres=28",
  fetchComedyMovies: "/discover/movie?with_genres=35",
  fetchHorrorMovies: "/discover/movie?with_genres=27",
  fetchRomanceMovies: "/discover/movie?with_genres=10749",
  fetchDocumentaries: "/discover/movie?with_genres=99",

  // TV Shows
  fetchPopularTv: "/tv/popular",
  fetchTopRatedTv: "/tv/top_rated",
  fetchTvDrama: "/discover/tv?with_genres=18",
  fetchTvComedy: "/discover/tv?with_genres=35",
  fetchTvAnimation: "/discover/tv?with_genres=16",
  fetchTvSciFi: "/discover/tv?with_genres=10765",
  fetchTvCrime: "/discover/tv?with_genres=80",

  // Movies
  fetchPopularMovies: "/movie/popular",
  fetchNowPlaying: "/movie/now_playing",

  // New & Popular
  fetchUpcoming: "/movie/upcoming",
  fetchAiringToday: "/tv/airing_today",
  fetchOnTheAir: "/tv/on_the_air",
};

export const languageRequest = (code) =>
  `/discover/movie?with_original_language=${code}&sort_by=popularity.desc`;

export default requests;
