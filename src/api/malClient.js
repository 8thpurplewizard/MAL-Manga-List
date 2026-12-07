import axios from "axios";
import { parseMangaList } from "../utils/parseMangaList";

/** Fetches and parses a user's MAL manga list (through the dev proxy in setupProxy.js). */
export async function fetchMangaList(username, status) {
  const response = await axios.get(`/api/mangalist/${encodeURIComponent(username)}`, {
    params: { status },
    responseType: "text",
  });
  return parseMangaList(response.data);
}
