import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one original final boss name, nothing else.
// Chosen for aloud weight and a concrete image: luxury cloth over an
// execution blade, sovereign menace a player can repeat days later.
const bossName = "The Velvet Guillotine";

// Gate: 1-60 characters, not only whitespace. Judge brief: 1-3 words.
const MAX_NAME_CHARS = 60;
const MAX_NAME_WORDS = 3;

const nameChars = [...bossName].length;
const nameWords = bossName.trim().split(/\s+/).filter(Boolean).length;

if (bossName.trim().length === 0 || nameChars > MAX_NAME_CHARS) {
  throw new Error(
    `boss name must be 1-${MAX_NAME_CHARS} characters and not only whitespace, got ${nameChars}`,
  );
}

if (nameWords < 1 || nameWords > MAX_NAME_WORDS) {
  throw new Error(
    `boss name must be 1-${MAX_NAME_WORDS} words, got ${nameWords}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bossName, "utf8");
