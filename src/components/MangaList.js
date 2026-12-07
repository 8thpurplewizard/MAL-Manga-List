import MangaCard from "./MangaCard";
import SectionTitle from "./SectionTitle";

const MangaList = ({ mangas, isLoading }) => {
  if (mangas.length === 0) {
    return (
      <p className="mt-4 text-center text-gray-500 dark:text-gray-400">
        {isLoading
          ? "Please wait..."
          : "No manga data loaded yet. Click 'Fetch Manga List' to begin."}
      </p>
    );
  }

  return (
    <>
      <SectionTitle>Manga List</SectionTitle>
      <div className="space-y-4">
        {mangas.map((manga) => (
          <MangaCard key={manga.id} manga={manga} />
        ))}
      </div>
    </>
  );
};

export default MangaList;
