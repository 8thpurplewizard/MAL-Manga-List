import { useCallback, useState } from "react";
import { fetchMangaList } from "../api/malClient";

const useMangaData = () => {
  const [mangaData, setMangaData] = useState([]);
  const [status, setStatus] = useState("Click 'Fetch Manga List' to load.");
  const [isLoading, setIsLoading] = useState(false);

  const loadMangaList = useCallback(async (username, listStatus) => {
    setIsLoading(true);
    setStatus("Fetching manga list...");
    setMangaData([]);

    try {
      const mangas = await fetchMangaList(username, listStatus);
      setMangaData(mangas);
      setStatus(`Loaded ${mangas.length} manga.`);
    } catch (error) {
      setStatus(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { mangaData, status, isLoading, loadMangaList };
};

export default useMangaData;
