import { describe, expect, it } from "vitest";
import {
  getGenres,
  getMediaType,
  getTitle,
  getTypeLabel,
  getYear,
  hasImage,
  imageSrcSet,
  imageUrl,
  isRecent,
  itemKey,
  truncate,
} from "./movieMeta.js";

// Helper: an ISO date `days` ago, for the isRecent window.
const daysAgo = (days) =>
  new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10);

describe("imageUrl", () => {
  it("builds a TMDB url at the default w500 size", () => {
    expect(imageUrl("/poster.jpg")).toBe("https://image.tmdb.org/t/p/w500/poster.jpg");
  });

  it("honours an explicit size", () => {
    expect(imageUrl("/backdrop.jpg", "w1280")).toBe(
      "https://image.tmdb.org/t/p/w1280/backdrop.jpg",
    );
  });

  // TMDB returns null for titles with no artwork; callers rely on null so they
  // can skip rendering an <img> rather than requesting a broken url.
  it("returns null when there is no path", () => {
    expect(imageUrl(null)).toBeNull();
    expect(imageUrl(undefined)).toBeNull();
    expect(imageUrl("")).toBeNull();
  });
});

describe("imageSrcSet", () => {
  it("offers the card width buckets with their descriptors", () => {
    expect(imageSrcSet("/poster.jpg")).toBe(
      "https://image.tmdb.org/t/p/w342/poster.jpg 342w, " +
        "https://image.tmdb.org/t/p/w500/poster.jpg 500w, " +
        "https://image.tmdb.org/t/p/w780/poster.jpg 780w",
    );
  });

  // undefined (not null) so React omits the attribute entirely.
  it("is undefined when there is no path", () => {
    expect(imageSrcSet(null)).toBeUndefined();
    expect(imageSrcSet("")).toBeUndefined();
  });
});

describe("hasImage", () => {
  it("accepts a title with either artwork", () => {
    expect(hasImage({ backdrop_path: "/a.jpg" })).toBe(true);
    expect(hasImage({ poster_path: "/b.jpg" })).toBe(true);
  });

  it("rejects a title with neither, and bad input", () => {
    expect(hasImage({ backdrop_path: null, poster_path: null })).toBe(false);
    expect(hasImage({})).toBe(false);
    expect(hasImage(undefined)).toBe(false);
  });
});

describe("getMediaType / itemKey", () => {
  it("defaults to movie when TMDB omits media_type", () => {
    // Only /trending/all returns media_type; the discover endpoints do not.
    expect(getMediaType({ id: 1 })).toBe("movie");
    expect(getMediaType({ id: 1, media_type: "tv" })).toBe("tv");
  });

  it("keys a title by type and id", () => {
    expect(itemKey({ id: 42, media_type: "tv" })).toBe("tv-42");
    expect(itemKey({ id: 42 })).toBe("movie-42");
  });

  // A movie and a series can share an id, so the type has to be part of the
  // key or My List would treat them as the same entry.
  it("distinguishes a movie from a series with the same id", () => {
    expect(itemKey({ id: 7, media_type: "movie" })).not.toBe(
      itemKey({ id: 7, media_type: "tv" }),
    );
  });
});

describe("getTitle", () => {
  it("prefers the localised title over the original", () => {
    expect(getTitle({ title: "Parasite", original_title: "기생충" })).toBe("Parasite");
    expect(getTitle({ name: "Squid Game", original_name: "오징어 게임" })).toBe("Squid Game");
  });

  it("falls back to the original when there is no localised title", () => {
    expect(getTitle({ original_title: "Amélie" })).toBe("Amélie");
  });

  it("returns an empty string rather than undefined", () => {
    expect(getTitle({})).toBe("");
    expect(getTitle(undefined)).toBe("");
  });
});

describe("getYear", () => {
  it("reads the year from either date field", () => {
    expect(getYear({ release_date: "1999-03-31" })).toBe("1999");
    expect(getYear({ first_air_date: "2016-07-15" })).toBe("2016");
  });

  it("is empty when the date is missing", () => {
    expect(getYear({})).toBe("");
    expect(getYear(undefined)).toBe("");
  });
});

describe("getTypeLabel", () => {
  it("labels series and movies", () => {
    expect(getTypeLabel({ media_type: "tv" })).toBe("TV Series");
    expect(getTypeLabel({ media_type: "movie" })).toBe("Movie");
    expect(getTypeLabel({})).toBe("Movie");
  });
});

describe("getGenres", () => {
  it("maps TMDB genre ids to names", () => {
    expect(getGenres({ genre_ids: [28, 35] })).toEqual(["Action", "Comedy"]);
  });

  it("maps tv-only genre ids", () => {
    expect(getGenres({ genre_ids: [10765, 10759] })).toEqual([
      "Sci-Fi & Fantasy",
      "Action & Adventure",
    ]);
  });

  it("drops ids it does not know instead of rendering undefined", () => {
    expect(getGenres({ genre_ids: [28, 123456] })).toEqual(["Action"]);
  });

  it("caps the list so a card's genre line stays on one row", () => {
    expect(getGenres({ genre_ids: [28, 35, 18, 27, 53] })).toHaveLength(3);
    expect(getGenres({ genre_ids: [28, 35, 18, 27, 53] }, 2)).toEqual(["Action", "Comedy"]);
  });

  it("handles a missing genre_ids array", () => {
    expect(getGenres({})).toEqual([]);
    expect(getGenres(undefined)).toEqual([]);
  });
});

describe("isRecent", () => {
  it("accepts a title released inside the 90 day window", () => {
    expect(isRecent({ release_date: daysAgo(10) })).toBe(true);
    expect(isRecent({ first_air_date: daysAgo(89) })).toBe(true);
  });

  it("rejects an older title", () => {
    expect(isRecent({ release_date: daysAgo(200) })).toBe(false);
  });

  // Upcoming titles have a future release_date; they are not "recently added".
  it("rejects an unreleased title", () => {
    expect(isRecent({ release_date: daysAgo(-30) })).toBe(false);
  });

  it("rejects a missing or unparseable date", () => {
    expect(isRecent({})).toBe(false);
    expect(isRecent({ release_date: "" })).toBe(false);
    expect(isRecent({ release_date: "not a date" })).toBe(false);
  });
});

describe("truncate", () => {
  it("leaves short text alone", () => {
    expect(truncate("short", 20)).toBe("short");
  });

  it("cuts long text and appends an ellipsis", () => {
    expect(truncate("abcdefghij", 5)).toBe("abcde...");
  });

  it("does not leave a space before the ellipsis", () => {
    expect(truncate("ab cdef", 3)).toBe("ab...");
  });

  it("passes through empty input", () => {
    expect(truncate("", 5)).toBe("");
    expect(truncate(undefined, 5)).toBeUndefined();
  });
});
