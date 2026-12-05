import { PUBLISHING_STATUS, UNKNOWN, USER_STATUS } from "../constants/malStatus";

/** MAL uses 0 for "unknown" counts and "no score", so treat it as missing. */
const positiveNumberOrNull = (value) => {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : null;
};

const toManga = (item) => ({
  id: item.manga_id,
  title: String(item.manga_title ?? ""),
  imageUrl: item.manga_image_path,
  score: positiveNumberOrNull(item.manga_score_val),
  chapters: positiveNumberOrNull(item.manga_num_chapters),
  volumes: positiveNumberOrNull(item.manga_num_volumes),
  userStatus: USER_STATUS[item.status] ?? UNKNOWN,
  publishingStatus: PUBLISHING_STATUS[item.manga_publishing_status] ?? UNKNOWN,
  genres: (item.genres ?? []).map((genre) => genre.name),
});

/**
 * Extracts the manga list from a MAL list page. The page embeds its data as
 * HTML-escaped JSON in a `data-items` attribute; DOMParser decodes every
 * entity (not just &quot;).
 *
 * @throws if the page has no `data-items` (private list, unknown user, or MAL
 *         changed its markup) or the JSON is malformed.
 */
export function parseMangaList(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const json = doc.querySelector("[data-items]")?.getAttribute("data-items");

  if (!json) {
    throw new Error("No manga data found. Is the username right and the list public?");
  }

  return JSON.parse(json).map(toManga);
}
