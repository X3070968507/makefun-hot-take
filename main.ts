import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "AI coding agents did not kill junior developers; they killed the code review, and every merged PR is now a trust fall with autocomplete.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
