// Turns the client build and the server build into one static HTML file per page.
import fs from "node:fs";
import path from "node:path";
import { paths, render, sitemap } from "../dist-ssr/render.js";

const dist = path.resolve("dist");

// The CSS is a few KB, so it goes into the page: first paint then needs a single request.
const template = fs
  .readFileSync(path.join(dist, "index.html"), "utf8")
  .replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_, href) => `<style>${fs.readFileSync(path.join(dist, href), "utf8").trim()}</style>`);

if (template.includes('rel="stylesheet"')) throw new Error("A stylesheet was not inlined");

function write(file, content) {
  const target = path.join(dist, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
}

for (const page of paths) write(`${page}index.html`, render(page, template));
write("404.html", render("/404/", template));
write("sitemap.xml", sitemap());

console.log(`Prerendered ${paths.length} pages and 404.html`);
