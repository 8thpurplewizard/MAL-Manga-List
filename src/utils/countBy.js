/**
 * Counts items per key. `getKeys` returns one key or an array of keys, so an
 * item can be counted under several keys (e.g. once per genre).
 */
export function countBy(items, getKeys) {
  const counts = {};
  for (const item of items) {
    for (const key of [].concat(getKeys(item))) {
      counts[key] = (counts[key] ?? 0) + 1;
    }
  }
  return counts;
}
