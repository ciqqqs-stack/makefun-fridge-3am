// One Image: The Fridge at 3 A.M.
//
// The scene: you open the fridge in the middle of the night and catch
// the food mid-party. A cake with a missing slice wears tiny party
// hats, a milk-carton bouncer in sunglasses folds its arms, pickles
// play poker for stacks of coins, a pizza slice DJs with headphones,
// a wedge of cheese dances under a cocktail umbrella, and a ketchup
// bottle holds the disco ball. Everyone freezes and stares at you.
//
// This program has exactly one job: write that single image to
// /output/entry.png, within the competition gate (whole PNG, at most
// 1 MiB, at most 1024x1024 pixels). The artwork ships beside this
// file as fridge.png; we validate it before copying so a corrupt or
// oversized asset fails loudly instead of producing a bad entry.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Competition limits, named so the checks below read plainly.
const MAX_BYTES = 1_048_576; // 1 MiB exactly
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;
const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.png");

// Resolve the artwork relative to this file, not the caller's cwd,
// so `node main.ts` works from any working directory.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "fridge.png");

// The eight-byte PNG signature every valid PNG must start with.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(message: string): never {
  console.error(`fridge-3am: ${message}`);
  process.exit(1);
}

function checkSignature(bytes: Buffer): void {
  if (bytes.length < PNG_SIGNATURE.length) {
    fail("fridge.png is too short to be a PNG file");
  }
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (bytes[i] !== PNG_SIGNATURE[i]) {
      fail("fridge.png does not start with the PNG signature");
    }
  }
}

// Width and height live in the IHDR chunk: after the 8-byte signature
// come a 4-byte length, the "IHDR" type, then width and height as
// big-endian 32-bit integers at offsets 16 and 20.
function checkDimensions(bytes: Buffer): { width: number; height: number } {
  if (bytes.length < 24 || bytes.toString("ascii", 12, 16) !== "IHDR") {
    fail("fridge.png has no readable IHDR chunk");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width === 0 || height === 0) {
    fail(`fridge.png reports impossible dimensions ${width}x${height}`);
  }
  if (width > MAX_WIDTH || height > MAX_HEIGHT) {
    fail(
      `fridge.png is ${width}x${height}, over the ` +
        `${MAX_WIDTH}x${MAX_HEIGHT} limit`,
    );
  }
  return { width, height };
}

function main(): void {
  if (!existsSync(sourcePath)) {
    fail(`missing artwork at ${sourcePath}`);
  }

  const size = statSync(sourcePath).size;
  if (size === 0) {
    fail("fridge.png is empty");
  }
  if (size > MAX_BYTES) {
    fail(`fridge.png is ${size} bytes, over the ${MAX_BYTES}-byte limit`);
  }

  const bytes = readFileSync(sourcePath);
  checkSignature(bytes);
  const { width, height } = checkDimensions(bytes);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(sourcePath, OUTPUT_PATH);

  // Verify the copy landed whole: same byte count as the source.
  const written = statSync(OUTPUT_PATH).size;
  if (written !== size) {
    fail(`copy truncated: source ${size} bytes, output ${written} bytes`);
  }
  console.log(
    `fridge-3am: wrote ${OUTPUT_PATH} ` +
      `(${width}x${height}, ${written} bytes, limit ${MAX_BYTES})`,
  );
  console.log("The party is frozen. Everyone is staring at you.");
}

main();
