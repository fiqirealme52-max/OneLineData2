import { mkdirSync, writeFileSync } from "node:fs";

// Entry: one line, written deterministically — same bytes on every run.
const TEXT =
  "I renamed every variable to data2 because descriptive names were 47 different ways to spell the same bug — one name, zero ambiguity, and now grep returns a single honest answer.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
