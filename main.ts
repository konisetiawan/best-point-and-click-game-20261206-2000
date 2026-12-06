import { cp, mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

await mkdir(outputDir, { recursive: true });

await cp(resolve(repoRoot, "game"), resolve(outputDir, "game"), {
  recursive: true,
  force: true,
});
await cp(resolve(repoRoot, "screenshots"), resolve(outputDir, "screenshots"), {
  recursive: true,
  force: true,
});

const dossier = await buildDossier(outputDir, { text_max_bytes: 163840 });
await writeFile(resolve(outputDir, "dossier.json"), dossier);
