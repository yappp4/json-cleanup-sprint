// SPDX-License-Identifier: MIT
// Entry for the JSON Cleanup Sprint bounty on make.fun.
// The program below is the entry text: a Node.js 22 standard-library
// program that reads a JSON array of objects from stdin, keeps the
// first record for each id, sorts the survivors by ascending numeric
// id, and writes the resulting JSON array to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const program = `// JSON cleanup: first record per id, ascending numeric id.
import { readFileSync } from "node:fs";

// Read all of stdin at once; the input is one valid JSON array.
const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();

for (const record of records) {
  // Set an id only the first time it appears, so the first record
  // survives and a later duplicate, even with different data, drops.
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Compare ids by value, never as strings, so negatives and large
// safe integers order numerically. Records pass through untouched,
// preserving every field; an empty input array stays empty.
const sorted = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);
process.stdout.write(JSON.stringify(sorted));
`;

// The harness collects the entry text from the output directory it
// names; fall back to /output when it names none.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), program, "utf8");
