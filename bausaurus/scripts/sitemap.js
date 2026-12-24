// Write dist/sitemap.xml: the list of the pages, for the search engines.
// Run it once the site is built.
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const site = "https://www.grucloud.com/";
const dist = path.resolve(import.meta.dirname, "../dist");

// GitHub Pages serves "docs/a.html" at "docs/a", and "docs/index.html" at "docs/"
const toUrl = (file) =>
  new URL(
    file
      .split(path.sep)
      .join("/")
      .replace(/(^|\/)index\.html$/, "$1")
      .replace(/\.html$/, ""),
    site
  ).href;

const escapeXml = (text) => text.replaceAll("&", "&amp;");

const files = await readdir(dist, { recursive: true });
const urls = files
  .filter((file) => file.endsWith(".html") && file !== "404.html")
  .map(toUrl)
  .sort();

await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join("\n")}
</urlset>
`
);

console.log(`sitemap.xml: ${urls.length} pages`);
