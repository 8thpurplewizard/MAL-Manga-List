import { UNKNOWN } from "../constants/malStatus";

const orUnknown = (value) => value ?? UNKNOWN;

const MangaCard = ({ manga }) => {
  const details = [
    `Score: ${orUnknown(manga.score)}`,
    `Chapters: ${orUnknown(manga.chapters)}`,
    `Volumes: ${orUnknown(manga.volumes)}`,
    `Status: ${manga.publishingStatus}`,
    manga.genres.length > 0 && `Genres: ${manga.genres.join(", ")}`,
  ].filter(Boolean);

  return (
    <article className="flex overflow-hidden rounded-lg border border-blue-200 bg-white shadow-sm dark:border-blue-600 dark:bg-gray-900">
      <div className="shrink-0 content-center p-2">
        <img
          src={manga.imageUrl}
          alt={manga.title}
          width={100}
          height={100}
          className="object-cover"
        />
      </div>

      <div className="p-4">
        <p className="mb-2 text-sm uppercase tracking-wide text-blue-700 dark:text-blue-300">
          {manga.userStatus}
        </p>
        <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-gray-100">
          {manga.title}
        </h3>
        <p className="text-sm text-gray-700 dark:text-gray-300">{details.join(" | ")}</p>
      </div>
    </article>
  );
};

export default MangaCard;
