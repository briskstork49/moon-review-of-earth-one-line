import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "4 stars: four billion years pulling your tides, then lights blinked on, one species stared back, left footprints on me, stopped calling.";

if (SENTENCE.length < 1 || SENTENCE.length > 140 || SENTENCE.includes("\n")) {
  throw new Error(
    `Line must be a single line of 1-140 characters, got ${SENTENCE.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
