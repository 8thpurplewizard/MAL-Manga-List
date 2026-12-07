const compareValues = (a, b) =>
  typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b));

/**
 * Returns a sorted copy of `items` by `key`. Missing values (null/undefined)
 * always sort last, whichever direction is chosen.
 */
export function sortData(items, key, order = "asc") {
  const direction = order === "asc" ? 1 : -1;

  return [...items].sort((x, y) => {
    const a = x[key];
    const b = y[key];
    if (a == null && b == null) return 0;
    if (a == null) return 1;
    if (b == null) return -1;
    return direction * compareValues(a, b);
  });
}
