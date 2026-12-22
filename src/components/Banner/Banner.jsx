import NetflixBannerImage from "../../assets/image/logo.png";
import { Play, Plus, Check } from "lucide-react";
import styles from "./Banner.module.css";
import { useMemo, useState } from "react";
import { useMyList, useTrailer } from "../../context/hooks.js";
import { getTitle, imageUrl, truncate } from "../../utility/movieMeta.js";

/**
 * Hero banner. Receives already-loaded items from the page (no fetching of
 * its own, so the originals list is requested only once) and shows one at random.
 */
const Banner = ({ items = [], loading = false }) => {
  // Picked once per page view so the banner doesn't change on every re-render.
  const [seed] = useState(() => Math.random());
  const openTrailer = useTrailer();
  const { has, toggle } = useMyList();

  const movie = useMemo(() => {
    const candidates = items.filter((m) => m.backdrop_path && m.overview);
    return candidates.length ? candidates[Math.floor(seed * candidates.length)] : null;
  }, [items, seed]);

  const inList = movie ? has(movie) : false;
  const backdrop = movie ? imageUrl(movie.backdrop_path, "w1280") : null;

  return (
    <div
      className={styles.banner}
      style={{
        backgroundSize: "cover",
        // While loading show a plain dark banner; if loading failed, fall back
        // to the static image defined in the CSS.
        ...(backdrop
          ? { backgroundImage: `url("${backdrop}")` }
          : loading
            ? { backgroundImage: "none" }
            : {}),
      }}
    >
      <div className={styles.contents}>
        {/* netflix image  */}
        <img
          className={styles.logoImg}
          src={NetflixBannerImage}
          alt="Netflix Logo"
        />

        {/* title */}
        <h1 className={styles.title}>{movie ? getTitle(movie) : ""}</h1>

        {/* description */}
        <p className={styles.description}>{movie ? truncate(movie.overview, 150) : ""}</p>

        {/* buttons */}
        <div className={styles.buttonContainer}>
          <button
            type="button"
            className={styles.button}
            disabled={!movie}
            onClick={() => openTrailer(movie)}
          >
            <Play size={30} /> Play
          </button>
          <button
            type="button"
            className={styles.button}
            disabled={!movie}
            onClick={() => toggle(movie)}
            aria-pressed={inList}
          >
            {inList ? <Check size={30} /> : <Plus size={30} />} My List
          </button>
        </div>
      </div>

      {/* fading effect */}

      <div className={styles.fadeBottom}></div>
    </div>
  );
};
export default Banner;
