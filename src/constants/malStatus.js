// Numeric codes used by MyAnimeList in a manga list's `data-items` JSON.

export const UNKNOWN = "N/A";

/** The reader's own status for a manga (`item.status`). */
export const USER_STATUS = {
  1: "Reading",
  2: "Completed",
  3: "On Hold",
  4: "Dropped",
  6: "Plan to Read",
};

/** MAL's `?status=` value that returns every entry on the list. */
export const ALL_STATUSES = 7;

/** The manga's own publication status (`item.manga_publishing_status`). */
export const PUBLISHING_STATUS = {
  1: "Publishing",
  2: "Finished",
  3: "Not Yet Published",
  4: "On Hiatus",
  5: "Discontinued",
};

export const STATUS_FILTER_OPTIONS = [
  { value: ALL_STATUSES, label: "All Manga" },
  ...Object.entries(USER_STATUS).map(([value, label]) => ({
    value: Number(value),
    label,
  })),
];
