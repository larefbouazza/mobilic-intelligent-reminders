import { copyFile, mkdir, readFile, readdir } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const destination = join(root, "dist");
const files = new Map([
  ["index.html", "tokrize-demo/index.html"],
  ["tokrize.css", "tokrize-demo/tokrize.css"],
  ["tokrize.js", "tokrize-demo/tokrize.js"],
  ["manifest.json", "tokrize-demo/manifest.json"],
  ["service-worker.js", "tokrize-demo/service-worker.js"],
  ["tokrize-mark.svg", "public/tokrize-mark.svg"],
  ["legal-notices/index.html", "tokrize-demo/legal-notices/index.html"],
  ["donnees-personnelles/index.html", "tokrize-demo/donnees-personnelles/index.html"],
  ["privacy-policy/index.html", "tokrize-demo/donnees-personnelles/index.html"]
]);
const forbidden = /mobilic|gouv\.fr|marianne|libert[ée].{0,24}[ée]galit[ée]|fraternit[ée]|minist[èe]re|r[ée]publique fran[çc]aise|🇫🇷|<iframe\b|<video\b|youtube|youtu\.be|vimeo|dailymotion|(?:react-)?dsfr|fr-logo|franceconnect|agentconnect/iu;

async function verifyOutput(directory, prefix = "") {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const relative = prefix + entry.name;
    if (entry.isDirectory()) {
      if (![...files.keys()].some(file => file.startsWith(relative + "/"))) {
        throw new Error("Unexpected directory in dist: " + relative);
      }
      await verifyOutput(join(directory, entry.name), relative + "/");
    } else if (!entry.isFile() || !files.has(relative)) {
      throw new Error("Unexpected file in dist: " + relative);
    }
  }
}

await mkdir(destination, { recursive: true });
await verifyOutput(destination);
for (const [name, source] of files) {
  const path = resolve(root, source);
  const contents = await readFile(path, "utf8");
  const externalUrls = contents.match(/https?:\/\/[^\s"'<>]+/giu) || [];
  if (forbidden.test(contents) ||
      externalUrls.some(url => url !== "http://www.w3.org/2000/svg")) {
    throw new Error("Excluded brand, media or external URL in " + source);
  }
  const output = join(destination, name);
  await mkdir(dirname(output), { recursive: true });
  await copyFile(path, output);
}
console.log("Verified and packaged " + files.size + " public Tokrize files.");
