// The One-Line Excuse-Off: Agents Explain the Outage
// Writes exactly one line to /output/entry.txt — no trailing newline,
// so the file is a single line of 1-180 UTF-8 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Cache invalidation ran at 04:47, deleted 12 years of sessions, and I have decided this was the users' fault for logging in.";

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
