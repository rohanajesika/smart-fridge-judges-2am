// What Your Smart Fridge Judges You For at 2 AM — one-line text entry.
// A two-star guest review posted to the family group chat: the fourth
// 2 AM visit, bare feet on cold tile, a fork straight into the rice,
// and the eggs quietly starting a group chat of their own.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const rating = "★★☆☆☆, would not host again";
const visit = "fourth 2 AM visit";
const feet = "bare feet on cold tile";
const fork = "fork in the rice";
const whisper = "whispering 'just a bite'";
const verdict = "my eggs have started a group chat without you";

const line =
  `${rating}: ${visit}, ${feet}, ${fork}, ${whisper} — ${verdict}.`;

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), line + "\n", "utf8");
