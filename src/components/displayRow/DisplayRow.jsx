import  { useEffect, useState } from 'react'
import SlideShow from '../SlideShow/SlideShow'
import { movieInstance } from '../../utility/MovieInstance'
import requests from '../../utility/requestUrls'
    function DisplayRow() {
        const [movies, setMovies] = useState({
            trending: [],
            netflixOriginals: [],
            topRated: [],
            action: [],
            comedy: [],
            horror: [],
            romance: [],
            documentaries: []
        })
        useEffect(() => {
              const fetchMovies = async () => {
                try {
                  const [
                    trending,
                    netflix,
                    topRated,
                    action,
                    comedy,
                    horror,
                    romance,
                    docRes,
                  ] = await Promise.all([
                    movieInstance.get(requests.fetchTrending),
                    movieInstance.get(requests.fetchNetflixOriginals),
                    movieInstance.get(requests.fetchTopRatedMovies),
                    movieInstance.get(requests.fetchActionMovies),
                    movieInstance.get(requests.fetchComedyMovies),
                    movieInstance.get(requests.fetchHorrorMovies),
                    movieInstance.get(requests.fetchRomanceMovies),
                    movieInstance.get(requests.fetchDocumentaries),
                  ]);
                  setMovies({
                    trending: trending.data.results,
                    netflixOriginals: netflix.data.results,
                    topRated: topRated.data.results,
                    action: action.data.results,
                    comedy: comedy.data.results,
                    horror: horror.data.results,
                    romance: romance.data.results,
                    documentaries: docRes.data.results,
                  });
                } catch (error) {
                  console.log(error);
                }
            };
            fetchMovies();
        },[])
      

        return (
          <div>
            <SlideShow title="Netflix trending" movies={movies.trending} />
            <SlideShow
              title="Popular on Netflix"
              movies={movies.netflixOriginals}
            />
            <SlideShow title="Action" movies={movies.action} />
            <SlideShow title="Top Rated" movies={movies.topRated} />
            <SlideShow title="comedy" movies={movies.comedy} />
            <SlideShow title="horror" movies={movies.horror} />
            <SlideShow title="romance" movies={movies.romance} />
            <SlideShow title="documentaries" movies={movies.documentaries} />
          </div>
        );

    }
export default DisplayRow