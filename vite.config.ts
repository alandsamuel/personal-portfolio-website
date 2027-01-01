import { readFileSync } from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";

/** In development, renders each requested page on the server, as the build does. */
const renderPages = (): Plugin => ({
  name: "render-pages",
  configureServer(server) {
    server.watcher.on("change", (file) => {
      if (/\.tsx?$|index\.html$/.test(file)) server.ws.send({ type: "full-reload" });
    });
    return () => {
      server.middlewares.use(async (req, res, next) => {
        try {
          const url = new URL(req.originalUrl ?? "/", "http://localhost").pathname;
          const { render, paths } = await server.ssrLoadModule("/src/render.tsx");
          const html = await server.transformIndexHtml(url, render(url, readFileSync("index.html", "utf8")));
          res.statusCode = paths.includes(url.endsWith("/") ? url : `${url}/`) ? 200 : 404;
          res.setHeader("Content-Type", "text/html");
          res.end(html);
        } catch (error) {
          next(error);
        }
      });
    };
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  appType: "custom",
  publicDir: isSsrBuild ? false : "public",
  server: { host: "::", port: 8080 },
  esbuild: { jsx: "automatic" },
  plugins: [renderPages()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
}));
