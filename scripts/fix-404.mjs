import { readFileSync, writeFileSync } from "node:fs";

const file = new URL("../dist/404.html", import.meta.url);
let html = readFileSync(file, "utf8");
html = html.replace(/<link rel="canonical"[^>]*>\s*/g, "");
html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, "");
html = html.replaceAll("./", "/karnij/");
html = html.replaceAll("src='/karnij/", "src='/karnij/");
writeFileSync(file, html);
console.log("404 paths rewritten to /karnij/");
