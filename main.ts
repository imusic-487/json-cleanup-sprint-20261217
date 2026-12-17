import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text: a Node.js 22 program (standard library only) that
// reads a JSON array from stdin, keeps the first record per id,
// sorts survivors by ascending numeric id, and writes the JSON
// array to stdout with every field preserved.
const entry = `// JSON cleanup: keep the first record for each id, sort the
// survivors by ascending numeric id, preserve every field.
const fs = require("node:fs");

// Read all of stdin and parse the JSON array of records.
const records = JSON.parse(fs.readFileSync(0, "utf8"));

// One pass (O(n)): index the first record seen for each id.
// Later duplicates, even with different data, are dropped;
// records themselves are kept whole, so every field survives.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Compare ids numerically, never as strings and without
// subtraction: (a > b) - (a < b) is -1, 0 or 1 and stays exact
// for negatives and large safe integers alike.
const survivors = [...firstById.values()];
survivors.sort((a, b) => (a.id > b.id) - (a.id < b.id));

// Stdout is exactly the resulting JSON array; [] stays [].
process.stdout.write(JSON.stringify(survivors));
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
} catch {
  // Fallback only if the harness output path is unavailable.
  writeFileSync(join(process.cwd(), "entry.txt"), entry, "utf8");
}
