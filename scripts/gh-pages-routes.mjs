// Copies dist/index.html to each client-side route so GitHub Pages serves
// them with a 200 (and to 404.html as the fallback for anything else).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const html = readFileSync(join(dist, "index.html"), "utf8");
const blogSrc = readFileSync("src/data/blog.ts", "utf8");
const slugs = [...blogSrc.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);

const routes = ["calendar", "outreach", "blog", ...slugs.map((s) => `blog/${s}`)];
for (const route of routes) {
  mkdirSync(join(dist, route), { recursive: true });
  writeFileSync(join(dist, route, "index.html"), html);
}
writeFileSync(join(dist, "404.html"), html);
console.log(`Wrote ${routes.length} route pages + 404.html`);
