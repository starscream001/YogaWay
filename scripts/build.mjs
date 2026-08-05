import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = resolve(projectRoot, "dist");

if (!outputDir.startsWith(`${projectRoot}${sep}`)) {
  throw new Error("Некорректный путь каталога сборки");
}

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });

const files = ["index.html", "about.html", "trainers.html", "contact.html"];
for (const file of files) {
  await cp(resolve(projectRoot, file), resolve(outputDir, file));
}

await mkdir(resolve(outputDir, "css"), { recursive: true });
await cp(resolve(projectRoot, "css", "main.css"), resolve(outputDir, "css", "main.css"));
await mkdir(resolve(outputDir, "js"), { recursive: true });
await cp(resolve(projectRoot, "js", "main.js"), resolve(outputDir, "js", "main.js"));
await cp(resolve(projectRoot, "js", "site-config.js"), resolve(outputDir, "js", "site-config.js"));
await cp(resolve(projectRoot, "img"), resolve(outputDir, "img"), { recursive: true });

console.log(`YogaWay собран: ${outputDir}`);
