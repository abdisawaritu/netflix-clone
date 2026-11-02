import styles from "./MovieCard.module.css";
import { FaCirclePlay } from "react-icons/fa6";
import { BsPlusCircle } from "react-icons/bs";
import { GoCheckCircleFill } from "react-icons/go";
import { IoIosArrowDropdownCircle } from "react-icons/io";
import { useEffect, useRef, useState } from "react";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const cardRef = useRef(null);
  let genres = ["Adventure", "Action", "Thriller"];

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

  const handleCardClick = (e) => {
    // Toggle popup on click/tap
    setIsExpanded((prev) => !prev);
  };

  return (
    <div
      ref={cardRef}
      className={`${styles.cardWrapper} ${isExpanded ? styles.active : ""}`}
      onClick={handleCardClick}
    >
      {/* poster image */}
      <img
        className={styles.poster}
        src={`${IMAGE_BASE_URL}${movie?.poster_path || movie?.backdrop_path}`}
        alt={movie?.title || movie?.name || "Movie Poster"}
        loading="lazy"
      />

      {/* hover & click popup card */}
      <div
        className={`${styles.hoverCard} ${isExpanded ? styles.showCard : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* img */}
        <img
          className={styles.hoverImage}
          src={`${IMAGE_BASE_URL}${movie?.backdrop_path || movie?.poster_path}`}
          alt={movie?.title || movie?.name || "Movie Preview"}
        />
        {/* badge */}
        <div className={styles.badge}>Recently added</div>

        {/* button row */}
        <div className={styles.buttonsRow}>
          <FaCirclePlay
            className={styles.circleButton}
            color="white"
            size={36}
          />
          <BsPlusCircle
            className={styles.circleButton}
            color="white"
            size={36}
          />
          <GoCheckCircleFill
            className={styles.circleButton}
            color="white"
            size={36}
          />
          <IoIosArrowDropdownCircle
            color="white"
            size={36}
            className={styles.circleButtonSmall}
            onClick={() => setIsExpanded(false)}
          />
        </div>

        {/* meta data */}
        <div className={styles.metaRow}>
          <span className={styles.tag}>U/A 16+</span>
          <span className={styles.tag}>Movie</span>
          <span className={styles.tag}>HD</span>
        </div>

        {/* genres */}
        <div className={styles.genres}>
          {genres?.map((g, index) => {
            return (
              <span key={index}>
                {g}
                {index < genres.length - 1 && (
                  <span className={styles.dot}>• </span>
                )}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
