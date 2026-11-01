import { useState } from "react";
import {
  MdPlayArrow,
  MdAdd,
  MdCheck,
  MdKeyboardArrowDown,
} from "react-icons/md";
import classes from "./Card.module.css";

// TMDB sends image paths like "/abc123.jpg" (no domain), so we add the base URL.
// Local images (imported from /assets) are already full URLs and pass through.
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
const isTmdbPath = (p) => /^\/[^/]+\.(jpg|jpeg|png|webp)$/i.test(p || "");
const toImageUrl = (p) => (isTmdbPath(p) ? TMDB_IMAGE_BASE + p : p);

/**
 * Movie card with a Netflix-style hover preview.
 *
 * Props
 *  - movie    (required) object. Works with both local Data.js items and TMDB results:
 *       id, title | name | original_name,
 *       poster_path | backdrop_path,
 *       badge?, matureRating?, category?, quality?, genres? (string[]), media_type?
 *  - onPlay?  (movie) => void
 *  - onAdd?   (movie, isAdded) => void     "+" button (My List)
 *  - onLike?  (movie, isLiked) => void     "✓" button
 *  - onMore?  (movie) => void              chevron button (e.g. open a details modal)
 */
function Card({ movie, onPlay, onAdd, onLike, onMore }) {
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);

  if (!movie) return null;

  const title = movie.title || movie.name || movie.original_name || "Untitled";
  const image = toImageUrl(movie.poster_path || movie.backdrop_path);
  const category =
    movie.category || (movie.media_type === "tv" ? "Series" : "Movie");

  const handleAdd = () => {
    setAdded((prev) => {
      onAdd?.(movie, !prev);
      return !prev;
    });
  };
  const handleLike = () => {
    setLiked((prev) => {
      onLike?.(movie, !prev);
      return !prev;
    });
  };

  return (
    // tabIndex lets keyboard users focus the card to open the preview
    <div className={classes.card} tabIndex={0}>
      {/* 1. Small thumbnail that is always visible */}
      <img className={classes.poster} src={image} alt={title} loading="lazy" />

      {/* 2. Hover preview panel (hidden until hover / keyboard focus) */}
      <div className={classes.preview} role="group" aria-label={`${title} preview`}>
        <img className={classes.previewImg} src={image} alt="" />

        <div className={classes.info}>
          <span className={classes.badge}>{movie.badge || "Recently added"}</span>

          <div className={classes.actions}>
            <div className={classes.actionGroup}>
              <button type="button" aria-label={`Play ${title}`} onClick={() => onPlay?.(movie)}>
                <MdPlayArrow size={22} />
              </button>
              <button
                type="button"
                aria-label="Add to My List"
                aria-pressed={added}
                className={added ? classes.active : ""}
                onClick={handleAdd}
              >
                <MdAdd size={22} />
              </button>
              <button
                type="button"
                aria-label="Mark as liked"
                aria-pressed={liked}
                className={liked ? classes.active : ""}
                onClick={handleLike}
              >
                <MdCheck size={22} />
              </button>
            </div>

            <button
              type="button"
              className={classes.more}
              aria-label="More info"
              onClick={() => onMore?.(movie)}
            >
              <MdKeyboardArrowDown size={22} />
            </button>
          </div>

          <p className={classes.meta}>
            <span>{movie.matureRating || "U/A 16+"}</span>
            <span>{category}</span>
            <span>{movie.quality || "HD"}</span>
          </p>

          <p className={classes.genres}>
            {movie.genres?.length ? movie.genres.join("  •  ") : title}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Card;
