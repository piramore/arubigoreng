import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, resolve, sep } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const EXIFLAB_DIR = resolve(import.meta.dirname, "dist/exiflab");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

/** Serves the built ExifLab (dist/exiflab) at /exiflab/ in `npm run dev` and `npm run preview`. */
function exiflab() {
  const serve = (req, res, next) => {
    const [path, query] = req.url.split("?");
    if (path === "/exiflab") {
      // ExifLab uses relative asset paths, so the trailing slash is required.
      res.writeHead(302, { Location: "/exiflab/" + (query ? `?${query}` : "") });
      return res.end();
    }
    if (!path.startsWith("/exiflab/")) return next();

    const file = join(EXIFLAB_DIR, path.slice("/exiflab/".length) || "index.html");
    if (!file.startsWith(EXIFLAB_DIR + sep) || !existsSync(file) || !statSync(file).isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      return res.end("Not found. Run `npm run build:exiflab` first.");
    }
    res.writeHead(200, { "Content-Type": MIME[extname(file)] ?? "application/octet-stream" });
    res.end(readFileSync(file));
  };
  return {
    name: "serve-exiflab",
    configureServer: (server) => void server.middlewares.use(serve),
    configurePreviewServer: (server) => void server.middlewares.use(serve),
  };
}

// `base: "./"` keeps asset paths relative, so the build works on GitHub Pages subpaths too.
export default defineConfig({
  plugins: [react(), exiflab()],
  base: "./",
});
