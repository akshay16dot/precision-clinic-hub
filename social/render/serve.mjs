// Tiny static server rooted at the repo, so templates can load /src/assets and /social/fonts.css.
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const root = path.resolve(new URL("../..", import.meta.url).pathname);
const types = { ".html":"text/html", ".css":"text/css", ".js":"text/javascript", ".mjs":"text/javascript", ".webp":"image/webp", ".png":"image/png", ".jpg":"image/jpeg", ".jpeg":"image/jpeg", ".svg":"image/svg+xml", ".woff2":"font/woff2", ".woff":"font/woff", ".mp4":"video/mp4" };
export function serve(port = 4810) {
  const server = http.createServer((req, res) => {
    const p = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "content-type": types[path.extname(p)] || "application/octet-stream" });
    fs.createReadStream(p).pipe(res);
  });
  return new Promise((ok) => server.listen(port, "127.0.0.1", () => ok(server)));
}
