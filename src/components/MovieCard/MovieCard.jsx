import styles from "./MovieCard.module.css";
import { FaCirclePlay } from "react-icons/fa6";
import { BsPlusCircle } from "react-icons/bs";
import { GoCheckCircleFill } from "react-icons/go";
import { IoIosArrowDropdownCircle } from "react-icons/io";
import { useEffect, useRef, useState } from "react";
import { useMyList, useTrailer } from "../../context/hooks.js";
import {
  getGenres,
  getTitle,
  getTypeLabel,
  getYear,
  imageSrcSet,
  imageUrl,
  isRecent,
} from "../../utility/movieMeta.js";

// Mirrors the slidesPerView breakpoints in SlideShow, so the browser can pick
// the right width before layout.
const CARD_SIZES =
  "(min-width: 1280px) 17vw, (min-width: 1024px) 21vw, (min-width: 768px) 26vw, (min-width: 480px) 36vw, 45vw";

function MovieCard({ movie }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const cardRef = useRef(null);
  const { has, toggle } = useMyList();
  const openTrailer = useTrailer();

  const title = getTitle(movie);
  const inList = has(movie);
  const genres = getGenres(movie);
  const year = getYear(movie);
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;
  // Cards are 16:9, so prefer the landscape backdrop for both images.
  const thumbPath = movie.backdrop_path || movie.poster_path;
  const thumb = imageUrl(thumbPath, "w500");
  const thumbSrcSet = imageSrcSet(thumbPath);

  // Close popup when clicking or tapping outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (cardRef.current && !cardRef.current.contains(e.target)) {
        setIsExpanded(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  // Toggle popup on click/tap
  const handleCardClick = () => setIsExpanded((prev) => !prev);

  // Enter and Space come free with the <button>; Escape has to be handled
  // here, and it bubbles up from whichever control inside the card has focus.
  const handleKeyDown = (e) => {
    if (e.key === "Escape") setIsExpanded(false);
  };

  return (
    <div
      ref={cardRef}
      className={`${styles.cardWrapper} ${isExpanded ? styles.active : ""}`}
      onKeyDown={handleKeyDown}
    >
      {/* poster image - a real button, so the preview can be opened with the
          keyboard and is announced as expandable */}
      <button
        type="button"
        className={styles.posterButton}
        onClick={handleCardClick}
        aria-expanded={isExpanded}
        aria-label={`${title} - show preview`}
      >
        <img
          className={styles.poster}
          src={thumb}
          srcSet={thumbSrcSet}
          sizes={CARD_SIZES}
          alt=""
          loading="lazy"
        />
      </button>

      {/* hover & click popup card */}
      <div className={`${styles.hoverCard} ${isExpanded ? styles.showCard : ""}`}>
        {/* img */}
        <img
          className={styles.hoverImage}
          src={thumb}
          srcSet={thumbSrcSet}
          sizes={CARD_SIZES}
          alt=""
        />

        <h3 className={styles.popupTitle}>{title}</h3>

        {/* badge - only for titles released in the last 90 days */}
        {isRecent(movie) && <div className={styles.badge}>Recently added</div>}

        {/* button row */}
        <div className={styles.buttonsRow}>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={() => openTrailer(movie)}
            aria-label={`Play trailer for ${title}`}
          >
            <FaCirclePlay className={styles.circleButton} color="white" size={36} />
          </button>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={() => toggle(movie)}
            aria-label={inList ? `Remove ${title} from My List` : `Add ${title} to My List`}
            aria-pressed={inList}
          >
            {inList ? (
              <GoCheckCircleFill className={styles.circleButton} color="white" size={36} />
            ) : (
              <BsPlusCircle className={styles.circleButton} color="white" size={36} />
            )}
          </button>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.iconBtnEnd}`}
            onClick={() => setIsExpanded(false)}
            aria-label="Close preview"
          >
            <IoIosArrowDropdownCircle
              color="white"
              size={36}
              className={styles.circleButtonSmall}
            />
          </button>
        </div>

        {/* meta data */}
        <div className={styles.metaRow}>
          {year && <span className={styles.tag}>{year}</span>}
          <span className={styles.tag}>{getTypeLabel(movie)}</span>
          {rating && <span className={styles.tag}>&#9733; {rating}</span>}
        </div>

        {/* genres */}
        {genres.length > 0 && (
          <div className={styles.genres}>
            {genres.map((g, index) => (
              <span key={g}>
                {g}
                {index < genres.length - 1 && <span className={styles.dot}>&bull; </span>}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MovieCard;
