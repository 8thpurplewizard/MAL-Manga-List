# MAL Manga Status

A small React app that loads a public [MyAnimeList](https://myanimelist.net) manga list and shows it as sortable cards with status, publishing and genre summaries.

## Running

```sh
npm install
npm start      # dev server on http://localhost:3000
npm test       # unit tests (parser, sorting, counting)
npm run format # Prettier
```

The default username in the form comes from `REACT_APP_MAL_USERNAME` in `.env`, put a personal override in `.env.local` (git-ignored).

## How it works

MAL has no CORS-friendly endpoint for list pages, so the dev server proxies `/api/*` to `https://myanimelist.net` (see `src/setupProxy.js`). The app fetches `/api/mangalist/<user>?status=<code>` and reads the JSON that MAL embeds in the page's `data-items` attribute.

The proxy only exists in `npm start`. In production the app calls a Cloudflare Worker instead (`worker/`), which forwards `/mangalist/*` to MAL and adds the CORS header for the GitHub Pages origin. The build picks it up from `REACT_APP_API_BASE`.

> Because this reads MAL's HTML, a markup change on their side will break parsing; the app then shows "No manga data found". MAL also embeds only the first 300 entries of a list in the page.

## Deployment

The site is published to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

One-time setup:

1. Deploy the Worker: `cd worker && npx wrangler login && npx wrangler deploy`. Note the `https://mal-proxy.<you>.workers.dev` URL it prints.
2. In the GitHub repo, go to **Settings > Secrets and variables > Actions > Variables** and add `MAL_PROXY_URL` with that URL.
3. Under **Settings > Pages**, set **Source** to **GitHub Actions**.

## Layout

```
src/
  api/malClient.js          HTTP call to the proxy (dev) or Worker (prod)
  constants/malStatus.js    MAL status codes -> labels, dropdown options
  utils/                    pure, unit-tested helpers
    parseMangaList.js       MAL page HTML -> manga objects
    sortData.js             sorting with missing values last
    countBy.js              tallies for the summaries
  hooks/                    React state around the helpers
    useMangaData.js         fetch + loading/status message
    useSortableData.js      sort key/order state
    useMangaStatistics.js   status/publishing/genre counts
  context/ThemeContext.js   light/dark theme (`dark` class on <html>)
  components/               presentational components
  App.js                    wires hooks to components
```

Styling is Tailwind CSS v3 (`tailwind.config.js`, `darkMode: "class"`), so components use `dark:` variants rather than a theme prop.
