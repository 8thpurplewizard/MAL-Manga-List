import axios from "axios";
import { parseMangaList } from "../utils/parseMangaList";

// "/api" goes through the dev proxy in setupProxy.js; production builds set
// REACT_APP_API_BASE to the Cloudflare Worker URL (see worker/).
const API_BASE = (process.env.REACT_APP_API_BASE || "/api").replace(/\/$/, "");

/** Fetches and parses a user's MAL manga list. */
export async function fetchMangaList(username, status) {
  const response = await axios.get(`${API_BASE}/mangalist/${encodeURIComponent(username)}`, {
    params: { status },
    responseType: "text",
  });
  return parseMangaList(response.data);
}
