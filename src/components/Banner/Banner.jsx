import { useState, useEffect } from "react";
import { movieInstance } from "../../utility/MovieInstance";
import requests from "../../utility/requestUrls";

function Banner() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchBanner() {
      try {
        const response = await movieInstance.get(
          requests.fetchNetflixOriginals,
        );

        const movies = response.data.results;
        console.log(movies)

        if (movies && movies.length > 0) {
          const randomIndex = Math.floor(Math.random() * movies.length);

          setMovie(movies[randomIndex]);
        }
      } catch (error) {
        console.error("Error fetching Netflix Originals:", error);
      }
    }

    fetchBanner();
  }, []);

  return (
    <div>
      {movie && (
        <div>
          <img
            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
            alt={movie.name}
          />
          <h2>{movie.name}</h2>
        </div>
      )}
    </div>
  );
}

export default Banner;