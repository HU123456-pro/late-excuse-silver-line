import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for being late: believable, specific, dry.
const entry =
  "Sorry I'm late: I was ready on time, then spent ten minutes hunting for keys doing an encore in yesterday's coat pocket.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
