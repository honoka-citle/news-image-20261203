// Entry for make.fun "Sum up 3 December's world news in one image"
// (news-image-20261203), final edition, evening revision. Node 22,
// standard library only.
//
// The front page is pre-drawn and shipped as entry.png beside this file:
// a dense one-page newspaper for Thursday 3 December 2026 -- 44 sourced
// stories in regional sections (Europe, Asia-Pacific, the Middle East,
// the Americas, Africa, economy, science and sport), each with a source
// and a status, a UTC timeline of the day, a dotted world map and an
// explicit date check.
//
// This program only carries that picture to the grader's output: it reads
// entry.png, checks it is a whole PNG inside the gate's limits, and writes
// the exact same bytes to /output/entry.png (or $MAKEFUN_OUTPUT_DIR when
// set, for local runs). Same input, same output, every run: the final
// edition is deterministic by construction, with no clock, no randomness
// and no network anywhere in the copy path.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const BYTE_CAP = 1_048_576;
const SIDE_CAP = 1024;

const here = fileURLToPath(new URL(".", import.meta.url));
const sourcePath = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = join(outDir, "entry.png");

const picture = readFileSync(sourcePath);

// A PNG starts with its 8-byte signature; width and height live in the
// IHDR chunk right after it (bytes 16-23, big-endian).
const SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng =
  picture.length >= 24 &&
  SIGNATURE.every((byte, i) => picture[i] === byte) &&
  picture.toString("latin1", 12, 16) === "IHDR";
if (!isPng) {
  throw new Error("entry.png is not a PNG file");
}
const width = picture.readUInt32BE(16);
const height = picture.readUInt32BE(20);
if (width === 0 || height === 0) {
  throw new Error("entry.png has a zero dimension in its IHDR");
}
if (picture.length > BYTE_CAP) {
  throw new Error(`entry.png is ${picture.length} bytes, over the 1 MiB cap`);
}
if (width > SIDE_CAP || height > SIDE_CAP) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
}
// The gate reads every PNG chunk, so a truncated file is refused even when
// its header looks fine: the last 12 bytes must be the IEND chunk
// (length 0, type IEND, CRC 0xAE426082).
const tail = picture.subarray(picture.length - 12);
const hasIend =
  tail.readUInt32BE(0) === 0 &&
  tail.toString("latin1", 4, 8) === "IEND" &&
  tail.readUInt32BE(8) === 0xae426082;
if (!hasIend) {
  throw new Error("entry.png is missing its IEND chunk");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, picture);
console.log(`wrote ${targetPath} (${picture.length} bytes, ${width}x${height})`);
