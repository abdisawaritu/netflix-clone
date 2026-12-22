import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import styles from "./TrailerModal.module.css";
import { movieInstance } from "../../utility/MovieInstance.js";
import { getMediaType, getTitle } from "../../utility/movieMeta.js";

// Prefer an official trailer, then any trailer, then a teaser, then any video.
const pickVideo = (videos) => {
  const yt = videos.filter((v) => v.site === "YouTube");
  return (
    yt.find((v) => v.type === "Trailer" && v.official) ||
    yt.find((v) => v.type === "Trailer") ||
    yt.find((v) => v.type === "Teaser") ||
    yt[0] ||
    null
  );
};

// Rendered through a portal: the slider's transforms would otherwise trap a
// position:fixed overlay inside the row.
export default function TrailerModal({ item, onClose }) {
  const [state, setState] = useState({ status: "loading", videoKey: null });
  const title = getTitle(item);

  useEffect(() => {
    let cancelled = false;
    movieInstance
      .get(`/${getMediaType(item)}/${item.id}/videos`)
      .then((res) => {
        if (cancelled) return;
        const video = pickVideo(res.data.results ?? []);
        setState(video ? { status: "ready", videoKey: video.key } : { status: "none", videoKey: null });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error", videoKey: null });
      });
    return () => {
      cancelled = true;
    };
  }, [item]);

  useEffect(() => {
    const onKeyDown = (e) => e.key === "Escape" && onClose();
    const previousOverflow = document.body.style.overflow;
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} trailer`)}`;

  return createPortal(
    <div
      className={styles.overlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} trailer`}
    >
      <div className={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Close trailer"
          autoFocus
        >
          <X size={22} />
        </button>

        {state.status === "ready" && (
          <iframe
            className={styles.player}
            src={`https://www.youtube-nocookie.com/embed/${state.videoKey}?autoplay=1&rel=0`}
            title={`${title} trailer`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        )}

        {state.status === "loading" && <p className={styles.message}>Loading trailer...</p>}

        {(state.status === "none" || state.status === "error") && (
          <div className={styles.message}>
            <p>
              {state.status === "none"
                ? `No trailer is available for "${title}".`
                : "Couldn't load the trailer. Please try again."}
            </p>
            <a href={searchUrl} target="_blank" rel="noopener noreferrer">
              Search on YouTube
            </a>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
