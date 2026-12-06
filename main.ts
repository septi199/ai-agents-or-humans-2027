import { mkdirSync, writeFileSync } from "node:fs";

const HEAD =
  "By 2027 AI agents out-earn humans: they never sleep, never quit, and sell finished work by the millisecond";
const TAIL = " — while humans are still billing hours and taking weekends off.";

const ENTRY = HEAD + TAIL;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
