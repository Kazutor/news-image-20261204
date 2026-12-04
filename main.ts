// THE WORLD TODAY — Friday 4 December 2026.
// Entry program for the make.fun news-image contest: it ships the finished
// front page (entry.png, drawn from the six verified stories in the README)
// and places a copy at $MAKEFUN_OUTPUT_DIR/entry.png. Nothing is fetched
// and nothing is drawn at run time, so every run writes the same bytes.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
