import styles from "./PosterGrid.module.css";
import MovieCard from "../MovieCard/MovieCard";
import { itemKey } from "../../utility/movieMeta.js";

/** Responsive grid of MovieCards - used by My List and Search results. */
const PosterGrid = ({ items }) => (
  <div className={styles.grid}>
    {items.map((movie) => (
      <MovieCard key={itemKey(movie)} movie={movie} />
    ))}
  </div>
);

export default PosterGrid;
