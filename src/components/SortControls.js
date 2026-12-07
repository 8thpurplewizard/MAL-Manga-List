const SORT_FIELDS = [
  { key: "title", label: "Title" },
  { key: "score", label: "Score" },
  { key: "chapters", label: "Chapters" },
  { key: "volumes", label: "Volumes" },
  { key: "publishingStatus", label: "Publishing Status" },
  { key: "userStatus", label: "User Status" },
];

const SortControls = ({ sortBy, sortOrder, onSort }) => (
  <div className="mb-6 flex flex-wrap justify-center gap-2">
    {SORT_FIELDS.map(({ key, label }) => {
      const isActive = key === sortBy;
      return (
        <button
          key={key}
          type="button"
          onClick={() => onSort(key)}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition duration-200 ${
            isActive ? "bg-blue-600 text-white" : "bg-blue-100 text-blue-800 hover:bg-blue-200"
          }`}
        >
          {label}
          {isActive && (sortOrder === "asc" ? " ▲" : " ▼")}
        </button>
      );
    })}
  </div>
);

export default SortControls;
