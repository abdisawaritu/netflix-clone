import MovieCard from "../MovieCard/MovieCard";
import styles from "./SlideShow.module.css";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css/navigation";

// Import Swiper styles
import "swiper/css";
import { itemKey } from "../../utility/movieMeta.js";
import { API_KEY } from "../../utility/MovieInstance.js";

const SKELETON_COUNT = 6;

const SlideShow = ({ title, movies, status = "ready", onRetry }) => {
  // Loaded fine but nothing to show: don't render an empty titled row.
  if (status === "ready" && movies.length === 0) return null;

  return (
    <div>
      <h2 className={styles.title}>{title}</h2>

      {status === "loading" && (
        <div className={styles.skeletonRow} aria-hidden="true">
          {Array.from({ length: SKELETON_COUNT }, (_, i) => (
            <div key={i} className={styles.skeleton} />
          ))}
        </div>
      )}

      {status === "error" && (
        <p className={styles.error} role="alert">
          {API_KEY
            ? "Couldn't load this list. "
            : "The TMDB API key is missing (set VITE_API_KEY). "}
          {API_KEY && (
            <button type="button" className={styles.retry} onClick={onRetry}>
              Try again
            </button>
          )}
        </p>
      )}

      {status === "ready" && (
        <div className={styles.Row}>
          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={10}
            slidesPerView={2.2}
            breakpoints={{
              480: {
                slidesPerView: 2.8,
                spaceBetween: 10,
              },
              768: {
                slidesPerView: 3.8,
                spaceBetween: 12,
              },
              1024: {
                slidesPerView: 4.8,
                spaceBetween: 12,
              },
              1280: {
                slidesPerView: 5.8,
                spaceBetween: 14,
              },
            }}
          >
            {movies.map((movie) => (
              <SwiperSlide key={itemKey(movie)}>
                <MovieCard movie={movie} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </div>
  );
};

export default SlideShow;
