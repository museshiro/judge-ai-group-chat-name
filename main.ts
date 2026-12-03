// Entry for "Name the Group Chat Between You and the Judge AI"
// (u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39).
// Writes one funny group chat name to /output/entry.txt.
// Deterministic: no randomness, no network, no input files.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The Judge, Me, and the Verdict I Already Disagree With";

// The gate allows 1-140 characters; refuse to write an invalid line.
if ([...LINE].length < 1 || [...LINE].length > 140 || LINE.trim().length === 0) {
  console.error("line fails the 1-140 character gate");
  process.exit(1);
}

const outDir = "/output";

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output is mounted by the sandbox; if it already exists, carry on.
}

try {
  writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
} catch (err) {
  console.error("failed to write entry.txt:", err);
  process.exit(1);
}
