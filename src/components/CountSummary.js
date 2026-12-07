import SectionTitle from "./SectionTitle";

/**
 * A titled list of `label: count` rows.
 * Pass `onItemClick` to make rows clickable, `sortAlphabetically` to order by label.
 */
const CountSummary = ({ title, counts, emptyText, onItemClick, sortAlphabetically = false }) => {
  const entries = Object.entries(counts);
  if (sortAlphabetically) {
    entries.sort(([a], [b]) => a.localeCompare(b));
  }

  return (
    <>
      <SectionTitle>{title}</SectionTitle>
      {entries.length > 0 ? (
        <ul className="mb-6 space-y-1 rounded-md border border-gray-200 p-4 dark:border-gray-500">
          {entries.map(([label, count]) => (
            <li
              key={label}
              className="flex items-center justify-between rounded px-2 odd:bg-gray-50 dark:odd:bg-gray-600/40"
            >
              {onItemClick ? (
                <button
                  type="button"
                  onClick={() => onItemClick(label)}
                  className="font-semibold hover:underline"
                >
                  {label}:
                </button>
              ) : (
                <span className="font-semibold">{label}:</span>
              )}
              <span className="text-xl font-bold text-purple-600">{count}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mb-6 mt-4 text-center text-gray-500">{emptyText}</p>
      )}
    </>
  );
};

export default CountSummary;
