// One-Line Office Jokes — make.fun bounty u-markk-st-one-line-office-jokes-a51f2bcc
//
// The program writes exactly one line — one single-line joke about office
// life — to /output/entry.txt. The house judge compares entries two at a
// time, so the line is built to the judge's brief: a real detail of office
// life (muting yourself mid-meeting to eat lunch) with the laugh landing
// in the last few words.
//
// The output is fully deterministic: the same fixed line on every run, no
// randomness, no network, no input. The gate requires UTF-8 text of 1 to
// 199 characters, not only whitespace; this line is 118 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I muted myself to eat lunch mid-meeting, and my boss said my chewing was the most insightful contribution all quarter.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");

console.log(`Wrote ${JOKE.length} characters to /output/entry.txt`);
