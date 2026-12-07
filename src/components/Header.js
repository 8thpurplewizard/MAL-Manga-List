import { useTheme } from "../context/ThemeContext";

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="mb-6 flex items-center justify-between">
      <h1 className="text-4xl font-bold">MAL Manga Status</h1>
      <button
        type="button"
        onClick={toggleTheme}
        className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-800 transition duration-200 hover:bg-gray-300 dark:bg-gray-600 dark:text-red-200 dark:hover:bg-gray-500"
      >
        Toggle Theme ({theme === "light" ? "Dark" : "Light"})
      </button>
    </div>
  );
};

export default Header;
