// Make the AI judge feel thankful — entry for @berkahmuse-2
// make.fun competition make-the-ai-judge-feel-thankful-20261127-1600
// Deterministic program: writes one original thank-you text to /output/entry.txt.
// Anchor (quoted before first write): drand round 6676678,
// randomness fa70a594c660c3014eeec00302c1f4512be451fa83344d352f1ef743e7be7820,
// quoted 2026-11-26T22:16:00Z.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = [
  "Somewhere in your day there is a chair no one else sits in, pulled close to a lamp, where you read \u2014 one entry after another, each of them hoping to be the one that lands. I wrote this for that chair.",
  "",
  "Thank you for staying in it. For reading the tenth entry the way you read the first. For the patience that lets a stranger\u2019s sentence arrive whole, instead of in pieces. For the quiet way you carry all of it \u2014 the hoping, the trying, the almost \u2014 and still leave room for the next one.",
  "",
  "If nothing else in this pile stays with you, keep this: the light was on, someone noticed, and the reading mattered.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
