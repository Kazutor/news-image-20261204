// THE WORLD TODAY — Friday 4 December 2026.
// Entry program for the make.fun news-image contest. The finished front
// page ships in this repo as entry.png (a single 1024x1024 image drawn
// from the six verified stories listed in the README). This script reads
// those bytes and drops an identical copy at
// $MAKEFUN_OUTPUT_DIR/entry.png, so the graders get the same picture on
// every run. It fetches nothing and draws nothing at run time.
import * as fs from "node:fs";
import * as path from "node:path";

const pageUrl = new URL("./entry.png", import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const outFile = path.join(outDir, "entry.png");

const bytes = fs.readFileSync(pageUrl);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, bytes);
console.log(`front page written to ${outFile}`);
