import MovieCard from "../MovieCard/MovieCard";
import styles from "./SlideShow.module.css";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css/navigation";

// Import Swiper styles
import "swiper/css";

const SlideShow = ({ title, movies }) => {
  return (
    <div>
      <h2 className={styles.title}>{title}</h2>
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
          {movies?.map((movie) => (
            <SwiperSlide key={movie.id}>
              <MovieCard movie={movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default SlideShow;
