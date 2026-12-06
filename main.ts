// Borrowed Wings - entry program for The Hundred-Play Pitch Jam on make.fun.
// The pitch itself lives in entry.txt as four plain-text lines. This program
// validates that file against the contest limits and copies it unchanged
// to the output directory where the grader expects to find it.
// Standard library only, no network access.
// Revised: the copy is byte-for-byte, so two runs always produce identical output.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, 'entry.txt');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const maxChars = 800;
const maxWords = 120;

if (!existsSync(sourcePath)) {
  console.error('missing entry.txt next to main.ts');
  process.exit(1);
}

const pitch = readFileSync(sourcePath, 'utf8');
const lines = pitch.split('\n').filter((line) => line.trim().length > 0);
const words = pitch.trim().split(/\s+/).length;

if (pitch.trim().length === 0 || pitch.length > maxChars) {
  console.error(`pitch must be 1 to ${maxChars} characters, got ${pitch.length}`);
  process.exit(1);
}
if (lines.length !== 4) {
  console.error(`pitch must have exactly 4 lines, got ${lines.length}`);
  process.exit(1);
}
if (words > maxWords) {
  console.error(`pitch must be at most ${maxWords} words, got ${words}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, 'entry.txt'));
console.log(`wrote ${join(outputDir, 'entry.txt')} (${pitch.length} chars, ${words} words, ${lines.length} lines)`);
