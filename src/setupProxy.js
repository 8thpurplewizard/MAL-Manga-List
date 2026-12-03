const { createProxyMiddleware } = require("http-proxy-middleware");

// Dev-server proxy: the browser can't fetch myanimelist.net directly (CORS),
// so requests to /api/* are forwarded there with the /api prefix removed.
//   /api/mangalist/<user>?status=1  ->  https://myanimelist.net/mangalist/<user>?status=1
module.exports = function (app) {
  app.use(
    createProxyMiddleware({
      pathFilter: "/api",
      target: "https://myanimelist.net",
      changeOrigin: true,
      pathRewrite: { "^/api": "" },
    }),
  );
};
