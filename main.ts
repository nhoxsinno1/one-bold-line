// One Bold Line: Crypto and AI Predictions for 2027 — make.fun entry.
// This program writes a single line to /output/entry.txt: a bold prediction
// for crypto and AI in 2027. The line is fixed in this file, so every run
// writes the same bytes: no network, no randomness, no clock, no input read.
//
// The line: by the end of 2027, an AI agent manages over $1 billion of
// on-chain assets with no human signing a transaction — a concrete,
// checkable outcome where AI and crypto compound.
//
// Why this line: a $1B threshold plus "no human signing" names a mechanism
// anyone can check on-chain, and it is bold enough to surprise while still
// being reachable inside 2027, unlike a vague "AI changes finance" take.

const LINE =
  "By the end of 2027, an AI agent will manage over $1 billion of on-chain assets without a single human signing a transaction.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await import("node:fs/promises").then(async (fs) => {
  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(`${outDir}/entry.txt`, LINE, "utf8");
});
