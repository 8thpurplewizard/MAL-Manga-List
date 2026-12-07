const FetchButton = ({ isLoading, disabled }) => (
  <button
    type="submit"
    disabled={isLoading || disabled}
    className="transform rounded-lg bg-indigo-500 px-4 py-3 font-bold text-red-200 transition duration-300 ease-in-out hover:scale-105 hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
  >
    {isLoading ? "Loading..." : "Fetch Manga List"}
  </button>
);

export default FetchButton;
