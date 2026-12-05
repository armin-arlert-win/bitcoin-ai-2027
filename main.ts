import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

// Field study (400 live entries, 6 Dec 2026): the board is saturated with
// "$250,000" price calls (39), "AI agents buy/hold BTC" (31) and "AI replaces
// traders" (30) — and 165 of 400 lines never even name 2027. The one empty
// angle with a named, checkable event is Satoshi: a single title mentions
// him, as a question, with no AI, no 2027 and no number. This line takes it:
// it names Bitcoin, AI and 2027 together, commits to a dated, falsifiable
// event (an AI unmasking Satoshi by June 2027) and a concrete threshold
// ($250,000), in 69 tight characters.
const TEXT =
  "An AI unmasks Satoshi by June 2027 — and Bitcoin still tops $250,000.";

const chars = [...TEXT].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry length ${chars} chars outside 1-180`);
}
if (/[\r\n]/.test(TEXT)) {
  throw new Error("entry must be a single line");
}
for (const word of ["Bitcoin", "AI", "2027"]) {
  if (!TEXT.includes(word)) {
    throw new Error(`entry must name ${word}`);
  }
}
if (!/\$\d/.test(TEXT)) {
  throw new Error("entry must carry a concrete number");
}
const bytes = Buffer.byteLength(TEXT, "utf8");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== TEXT) {
  throw new Error("read-back mismatch");
}
if (Buffer.byteLength(back, "utf8") !== bytes) {
  throw new Error("read-back byte length mismatch");
}
