import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "4 stars: four billion years pulling your tides, then lights blinked on, one species stared back, left footprints on me, stopped calling.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
