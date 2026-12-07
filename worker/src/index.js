// Cloudflare Worker: CORS proxy for MyAnimeList manga list pages.
//
// The browser can't read myanimelist.net responses directly (no CORS headers),
// so the production build calls this Worker instead of the dev-server proxy:
//   GET https://<worker>/mangalist/<user>?status=1
//     -> GET https://myanimelist.net/mangalist/<user>?status=1
//
// Only /mangalist/* is forwarded, and only ALLOWED_ORIGINS may read responses,
// so this can't be used as a general-purpose open proxy.

const MAL_ORIGIN = "https://myanimelist.net";

export default {
  async fetch(request, env) {
    const allowedOrigins = (env.ALLOWED_ORIGINS ?? "")
      .split(",")
      .map((o) => o.trim())
      .filter(Boolean);
    const origin = request.headers.get("Origin");
    const corsHeaders = {
      "Access-Control-Allow-Origin": allowedOrigins.includes(origin)
        ? origin
        : (allowedOrigins[0] ?? ""),
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      Vary: "Origin",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    if (request.method !== "GET") {
      return new Response("Method not allowed", { status: 405, headers: corsHeaders });
    }

    const url = new URL(request.url);
    if (!/^\/mangalist\/[^/]+$/.test(url.pathname)) {
      return new Response("Not found", { status: 404, headers: corsHeaders });
    }

    const upstream = await fetch(MAL_ORIGIN + url.pathname + url.search, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; mal-manga-proxy)" },
      // Cache MAL responses at Cloudflare's edge for 5 minutes.
      cf: { cacheTtl: 300, cacheEverything: true },
    });

    return new Response(upstream.body, {
      status: upstream.status,
      headers: {
        ...corsHeaders,
        "Content-Type": upstream.headers.get("Content-Type") ?? "text/html; charset=utf-8",
      },
    });
  },
};
