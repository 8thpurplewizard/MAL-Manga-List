import { useMemo } from "react";
import { countBy } from "../utils/countBy";

const NO_GENRE = "No Genre Specified";

const useMangaStatistics = (mangaData) =>
  useMemo(
    () => ({
      userStatusCounts: countBy(mangaData, (manga) => manga.userStatus),
      publishingStatusCounts: countBy(mangaData, (manga) => manga.publishingStatus),
      genreCounts: countBy(mangaData, (manga) =>
        manga.genres.length > 0 ? manga.genres : NO_GENRE,
      ),
    }),
    [mangaData],
  );

export default useMangaStatistics;
