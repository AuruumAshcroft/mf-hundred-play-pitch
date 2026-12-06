// The Hundred-Play Pitch Jam — make.fun entry
// Writes one original four-line game pitch to /output/entry.txt
// (gate: UTF-8 text, 1-800 characters, at most 120 words, exactly 4 lines).
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH = [
  "PARADOX REPAIR CO.",
  "You run a repair shop for broken timelines — every customer brings a paradox, and every fix rewrites your shop.",
  "In the first 30 seconds you greet a customer, read their paradox (a clock ticking backwards, a letter from tomorrow), and choose your first tool: a wrench that rewinds, glue that sticks two nows together, or a stamp that approves one timeline.",
  "No two paradoxes repeat — customers, tools, and consequences are drawn fresh each run, and every fix permanently changes who walks in next.",
].join("\n");

function main(): void {
  const text = PITCH.trim();
  const words = text.split(/\s+/).filter(Boolean).length;
  const lines = text.split("\n").length;
  if (text.length < 1 || text.length > 800) {
    throw new Error(`entry length ${text.length} chars outside 1-800`);
  }
  if (words > 120) {
    throw new Error(`entry has ${words} words, over the 120-word cap`);
  }
  if (lines !== 4) {
    throw new Error(`entry has ${lines} lines, must be exactly 4`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${text.length} chars, ${words} words, ${lines} lines to /output/entry.txt`);
}

main();
