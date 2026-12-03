// One-Star Review, Written by the Cat.
//
// A tiny Node 22 program (stdlib only) that writes the cat's one-star
// review of its owner's work-from-home setup to entry.txt.
//
// The review is a single string constant below. The program checks it
// against the competition gate before writing anything:
//   - it must be non-empty after trimming,
//   - it must be a single paragraph (no line breaks),
//   - it must be 1 to 130 characters long,
//   - it must end with a full stop, like a finished review.
// After writing, the program reads the file back and verifies the bytes
// it wrote are exactly the bytes on disk.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The cat's verdict. One star. He types all day, feeds the cat late,
// serves the wrong can, then dares to grab its belly mid-Zoom — so the
// cat sits on his keyboard, and his boss sees its butt.
const REVIEW =
  "One star. He types all day, feeds me late, wrong can, then grabs " +
  "my belly mid-Zoom. I sat on his keyboard. His boss saw my butt.";

// The gate: 1 to 130 characters of UTF-8 text, not only whitespace.
const MAX_CHARS = 130;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function validate(review: string): void {
  if (review.trim().length === 0) {
    fail("review is empty or only whitespace");
  }
  if (review !== review.trim()) {
    fail("review has leading or trailing whitespace");
  }
  if (review.length > MAX_CHARS) {
    fail(`review is ${review.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (review.length < 1) {
    fail("review is shorter than 1 character");
  }
  if (review.includes("\n") || review.includes("\r")) {
    fail("review must be a single paragraph, with no line breaks");
  }
  if (!review.endsWith(".")) {
    fail("review must end with a full stop");
  }
  const words = review.split(/\s+/).filter(Boolean);
  if (words.length < 5 || words.length > 40) {
    fail(`review has ${words.length} words, expected between 5 and 40`);
  }
  if (!review.startsWith("One star")) {
    fail("review must open as a one-star review");
  }
}

function main(): void {
  validate(REVIEW);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, REVIEW, "utf8");

  // Read it back and verify byte-for-byte, so a partial or mangled
  // write can never pass silently.
  const readBack = readFileSync(outPath, "utf8");
  if (readBack !== REVIEW) {
    fail(`read-back mismatch in ${outPath}`);
  }
  if (Buffer.byteLength(readBack, "utf8") === 0) {
    fail(`${outPath} is empty after writing`);
  }

  const words = REVIEW.split(/\s+/).filter(Boolean).length;
  console.log(`wrote ${outPath} (${REVIEW.length} chars, ${words} words)`);
  console.log(REVIEW);
}

main();
