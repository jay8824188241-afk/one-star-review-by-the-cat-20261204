import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "One star. Human stole my chair, skipped my 3pm lap meeting for video calls. I sat on the keyboard. Dinner is non-negotiable.";

// Gate: UTF-8 text of 1 to 130 characters, not only white space.
const chars = [...entry].length;
if (chars < 1 || chars > 130 || entry.trim().length === 0) {
  throw new Error(`entry fails gate: ${chars} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters, ${entry.split(/\s+/).length} words)`);
