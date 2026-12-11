// The Funniest One-Line Thing Your Laptop Said Before Dying
//
// The line is a countdown the owner already watched happen: 20%, 10%,
// 5%, then 1%. Each percentage is a warning that was seen and ignored,
// so the death at the end cannot honestly be called sudden. That is
// the setup, and it is also the evidence.
//
// The verdict after the em dash — "this death was a group project" —
// convicts the owner rather than begging the charger for mercy. A
// group project is the one death nobody claims: everyone was present,
// everyone saw the deadline coming, and somehow nobody did the work.
// Here the work was plugging in a cable. The laptop is not panicking;
// it is resigned and sarcastic, filing its final report.
//
// Drafted from ten candidates (see candidates.md) with the Lu Xun,
// Zhang Xuefeng, Feynman and Trump perspective skills plus meme_lookup
// (NO_HIT on every relevant phrase, so no borrowed meme). The winner
// began as a rhetorical question — "and you're calling 1% sudden?" —
// then was revised to a verdict, then cut from 68 to 50 characters by
// folding 1% back into the countdown and deleting every word the
// punchline did not pay off. The bare percentages read as the laptop's
// own system notifications ticking down, which sharpens the machine
// voice: this is not a human describing a dying laptop, it is the
// laptop's last status line.
//
// This program does exactly one job: put that sentence, byte for byte,
// at $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to /output). It never
// writes into the repository, so it also runs from a read-only mount,
// and the fixed constant makes every run produce identical bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "20%, 10%, 5%, 1% — this death was a group project.";

// Gate from the official kit: UTF-8 text, 1 to 120 characters, one line.
const SHORTEST = 1;
const LONGEST = 120;

// Tidy before judging: fold CRLF/CR to LF and squeeze whitespace runs.
// The constant is already tidy, so normalization must be a no-op — if a
// later edit smuggles in a stray newline or double space, we refuse to
// silently "fix" it and instead fail loudly, keeping checked == written.
const tidied = ENTRY.replace(/\r\n?/g, "\n").replace(/\s+/g, " ").trim();
if (tidied !== ENTRY) {
  throw new Error("entry constant is not in tidied form; edit it, do not patch it at runtime");
}

// Count code points by spreading the string. String.length counts
// UTF-16 units and Buffer length counts bytes; neither is the gate's
// unit. The em dash here is one character but three UTF-8 bytes, which
// is exactly why the two counts are tracked separately below.
const charCount = [...tidied].length;
if (charCount < SHORTEST || charCount > LONGEST) {
  throw new Error(`entry is ${charCount} characters, gate allows ${SHORTEST}-${LONGEST}`);
}
if (tidied.trim().length === 0 || /[\r\n]/.test(tidied)) {
  throw new Error("entry must be a single non-blank line");
}

// Pin the exact size as a second guard. The gate allows up to 120
// characters, but this entry was polished down to 50 on purpose: the
// countdown needs no "you watched" in front of it, because the reader
// supplies the watching. If a future edit lengthens the line, this
// check forces that edit to be deliberate rather than accidental.
const EXPECTED_CHARS = 50;
const EXPECTED_BYTES = 52;
if (charCount !== EXPECTED_CHARS || Buffer.byteLength(tidied, "utf8") !== EXPECTED_BYTES) {
  throw new Error(
    `entry is ${charCount} chars / ${Buffer.byteLength(tidied, "utf8")} bytes, expected ${EXPECTED_CHARS} / ${EXPECTED_BYTES}`,
  );
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetPath = join(targetDir, "entry.txt");
writeFileSync(targetPath, tidied, "utf8");

// Read it back and compare on both axes: the decoded text (after folding
// any CR/LF a filesystem might have introduced) and the raw byte length.
// 50 characters, 52 bytes — the two extra bytes are the em dash, and
// a check that conflated chars with bytes would either reject this
// entry or wave through a corrupted one. No trailing newline allowed.
const onDisk = readFileSync(targetPath);
const decoded = onDisk.toString("utf8").replace(/\r\n?/g, "\n");
const expected = Buffer.from(tidied, "utf8");
if (decoded !== tidied || onDisk.length !== expected.length) {
  throw new Error("read-back mismatch: entry.txt is not the entry byte for byte");
}
if (decoded.endsWith("\n") || onDisk.equals(Buffer.concat([expected, Buffer.from("\n")]))) {
  throw new Error("entry.txt must not end with a newline");
}

console.log(`entry.txt written: ${charCount} chars, ${expected.length} bytes -> ${targetPath}`);
