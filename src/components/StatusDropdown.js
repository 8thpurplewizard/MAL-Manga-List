const StatusDropdown = ({ value, options, onChange }) => (
  <select
    aria-label="List status"
    className="rounded-lg bg-gray-200 px-3 py-3 font-semibold text-gray-600 dark:bg-gray-900 dark:text-red-200"
    value={value}
    onChange={(event) => onChange(Number(event.target.value))}
  >
    {options.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>
);

export default StatusDropdown;
