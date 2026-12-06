// Indonesia in One Line — make.fun entry
// (u-rainaaprilia-indonesia-in-one-line-13ce195d).
// Writes a single vivid line promoting Indonesia to the world to
// /output/entry.txt. Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "At dawn in Raja Ampat, sunlight spilled gold across water so clear I counted reef fish from the boat — Indonesia is the last place on earth that still feels undiscovered.";

// The bounty caps the line at 280 characters; enforce it here so a
// future edit to LINE can never silently produce an invalid entry.
const MAX_CHARS = 280;

if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line is ${LINE.length} chars, exceeds ${MAX_CHARS}-char limit`,
  );
}

const content = LINE.trim();
if (content.includes("\n")) {
  throw new Error("entry must be a single line");
}
// The gate counts characters, but the leaderboard tie-break counts
// bytes — the em dash costs 3 bytes, so guard the byte size too and
// keep the line well inside the budget either way.
if (Buffer.byteLength(content, "utf8") > MAX_CHARS) {
  throw new Error("entry line exceeds the byte budget");
}

// One concrete morning, seen first-hand: dawn light on the clearest
// water in Raja Ampat, fish countable from the boat. The second half
// turns the image into a reason to go now — somewhere on earth still
// feels undiscovered, and it is Indonesia. Every word earns its place:
// "sunlight" (not "the sun") keeps the image in one breath.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", content, "utf8");
