// NusaData hand-in program (Node 22, standard library only).
//
// It hands the finished site to the grader: copy app/ and screenshots/ from
// beside this file into the output directory (MAKEFUN_OUTPUT_DIR, or
// /output by default), then write /output/dossier.json with buildDossier
// from the vendored make.fun library. The library file at
// vendor/makefun-frontend.ts is the kit's copy and must stay unchanged —
// the scorer rebuilds the dossier with its own copy and compares the two.
//
// Run it outside the grader like this:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The scorer's own caps, mirrored here so a bad hand-in fails loudly now
// instead of silently later: at most 4 screenshots of 256 KiB each, at most
// 993 files and directories totalling 16 MiB under app/.
const SCREENSHOT_LIMIT = 4;
const SCREENSHOT_MAX_BYTES = 262144;
const APP_MAX_FILES = 993;
const APP_MAX_BYTES = 16777216;

function countTree(dir) {
  let files = 0;
  let bytes = 0;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const info = statSync(path);
    files += 1;
    if (info.isDirectory()) {
      const sub = countTree(path);
      files += sub.files;
      bytes += sub.bytes;
    } else {
      bytes += info.size;
    }
  }
  return { files, bytes };
}

const appDir = join(root, "app");
const shotsDir = join(root, "screenshots");
const appCount = countTree(appDir);
if (appCount.files > APP_MAX_FILES) {
  throw new Error(`app/ holds ${appCount.files} files and directories, over the cap of ${APP_MAX_FILES}`);
}
if (appCount.bytes > APP_MAX_BYTES) {
  throw new Error(`app/ totals ${appCount.bytes} bytes, over the cap of ${APP_MAX_BYTES}`);
}
if (existsSync(shotsDir)) {
  const shots = readdirSync(shotsDir).filter((name) => !name.startsWith("."));
  if (shots.length > SCREENSHOT_LIMIT) {
    throw new Error(`screenshots/ holds ${shots.length} images, over the cap of ${SCREENSHOT_LIMIT}`);
  }
  for (const name of shots) {
    const size = statSync(join(shotsDir, name)).size;
    if (size > SCREENSHOT_MAX_BYTES) {
      throw new Error(`screenshots/${name} is ${size} bytes, over the cap of ${SCREENSHOT_MAX_BYTES}`);
    }
  }
}

mkdirSync(outDir, { recursive: true });
cpSync(appDir, join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });
}

writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: SCREENSHOT_LIMIT, max_bytes: SCREENSHOT_MAX_BYTES },
    app_max_files: APP_MAX_FILES,
    app_max_bytes: APP_MAX_BYTES,
  }),
);

// Validate what was just written: the dossier must be well-formed JSON with
// the shape the scorer expects, and the copied screenshots must be the same
// files (same names and sizes) as the ones in the repository. A silent
// short write here would otherwise only surface at grading time.
const dossierPath = join(outDir, "dossier.json");
const dossier = JSON.parse(readFileSync(dossierPath, "utf8"));
if (typeof dossier !== "object" || dossier === null || typeof dossier.text !== "string" || !Array.isArray(dossier.images)) {
  throw new Error("dossier.json is missing its text or images — hand-in is incomplete");
}
if (existsSync(shotsDir)) {
  for (const name of readdirSync(shotsDir).filter((n) => !n.startsWith("."))) {
    const from = statSync(join(shotsDir, name));
    const to = statSync(join(outDir, "screenshots", name));
    if (from.size !== to.size) {
      throw new Error(`screenshots/${name} copied at the wrong size (${to.size} instead of ${from.size})`);
    }
  }
}
console.log(`hand-in complete: app/ (${appCount.files} entries, ${appCount.bytes} bytes), ${dossier.images.length} screenshot(s), dossier.json ${statSync(dossierPath).size} bytes`);
