import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer, request } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const host = "127.0.0.1";
const port = Number(process.env.TOKRIZE_PILOT_PORT || 4173);
const apiPort = Number(process.env.TOKRIZE_PILOT_API_PORT || 5000);
const origin = `http://${host}:${port}`;
const build = resolve(fileURLToPath(new URL("../build/", import.meta.url)));
const types = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json"],
  [".css", "text/css; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".png", "image/png"],
  [".ico", "image/x-icon"],
  [".woff2", "font/woff2"],
  [".txt", "text/plain; charset=utf-8"]
]);

function proxyApi(req, res, path) {
  const headers = { ...req.headers, host: `${host}:${apiPort}` };
  const upstream = request(
    { hostname: host, port: apiPort, path, method: req.method, headers },
    reply => {
      res.writeHead(reply.statusCode, reply.headers);
      reply.pipe(res);
    }
  );
  upstream.on("error", () => {
    if (res.headersSent) res.destroy();
    else res.writeHead(502).end("Local Tokrize API unavailable");
  });
  req.pipe(upstream);
}

await stat(resolve(build, "index.html"));
createServer(async (req, res) => {
  if (req.headers.host !== `${host}:${port}`) return res.writeHead(400).end();
  res.setHeader("Cache-Control", "no-store");
  try {
    const url = new URL(req.url, origin);
    if (url.origin !== origin) return res.writeHead(400).end();
    if (url.pathname.startsWith("/api/")) {
      return proxyApi(req, res, url.pathname.slice(4) + url.search);
    }
    if (!["GET", "HEAD"].includes(req.method)) return res.writeHead(405).end();
    let file = resolve(build, "." + decodeURIComponent(url.pathname));
    if (file !== build && !file.startsWith(build + sep)) return res.writeHead(400).end();
    let entry = await stat(file).catch(() => null);
    if (entry?.isDirectory()) {
      file = resolve(file, "index.html");
      entry = await stat(file).catch(() => null);
    }
    if (!entry?.isFile() && !extname(url.pathname)) {
      file = resolve(build, "index.html");
      entry = await stat(file);
    }
    if (!entry?.isFile()) return res.writeHead(404).end();
    res.writeHead(200, {
      "Content-Type": types.get(extname(file)) || "application/octet-stream",
      "X-Content-Type-Options": "nosniff"
    });
    if (req.method === "HEAD") return res.end();
    createReadStream(file).on("error", () => res.destroy()).pipe(res);
  } catch {
    if (res.headersSent) res.destroy();
    else res.writeHead(400).end();
  }
}).listen(port, host, () => console.log(`Tokrize pilot: ${origin}`));
