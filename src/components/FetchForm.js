import { STATUS_FILTER_OPTIONS } from "../constants/malStatus";
import FetchButton from "./FetchButton";
import StatusDropdown from "./StatusDropdown";

/** Username, list-status filter and fetch button. Submits with Enter as well as the button. */
const FetchForm = ({
  username,
  onUsernameChange,
  listStatus,
  onListStatusChange,
  isLoading,
  onSubmit,
}) => {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex flex-wrap items-center gap-3">
      <input
        aria-label="MAL username"
        placeholder="MAL username"
        value={username}
        onChange={(event) => onUsernameChange(event.target.value)}
        className="min-w-0 flex-1 rounded-lg bg-gray-200 px-3 py-3 font-semibold text-gray-600 placeholder-gray-400 dark:bg-gray-900 dark:text-red-200"
      />
      <StatusDropdown
        value={listStatus}
        options={STATUS_FILTER_OPTIONS}
        onChange={onListStatusChange}
      />
      <FetchButton isLoading={isLoading} disabled={!username.trim()} />
    </form>
  );
};

export default FetchForm;
