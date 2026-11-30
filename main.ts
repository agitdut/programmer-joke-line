// programmer-joke-line — entry for make.fun "The One-Liner Room: Funniest Programmer Joke"
// Writes a single one-line programmer joke (<= 140 chars) to /output/entry.txt.
// Node 22, standard library only, fully deterministic: the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I asked the senior dev how long the fix would take. He said two hours. That was three sprints ago.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, on a single line. Fail loudly here
// rather than shipping an entry the gate would refuse.
const chars = [...JOKE];
if (JOKE.trim().length === 0) throw new Error("joke is blank");
if (chars.length > 140) throw new Error(`joke is ${chars.length} chars, over the 140 cap`);
if (JOKE.includes("\n")) throw new Error("joke must be a single line");

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

mkdirSync(OUT_DIR, { recursive: true });
// No trailing newline: the file is exactly the joke, byte for byte.
writeFileSync(OUT_FILE, JOKE, "utf8");
console.log(JOKE);
console.log(`(${chars.length} chars)`);
