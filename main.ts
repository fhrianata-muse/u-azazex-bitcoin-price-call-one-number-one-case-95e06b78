// run246 — Bitcoin Price Call: One Number, One Case
// Writes the forecast text to /output/entry.txt, byte-identical on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const forecast =
  "BTC/USD $55,000 at 21:00 WIB, 5 Dec 2026. After the quantum-warning flush to $50,730 " +
  "(lowest since Aug 2024) and $2.64B liquidations, forced selling is exhausted; a 50% " +
  "retracement of the $50,730\u2013$59,343 range gives $55,000. Breaks if $50,730 fails again.";

// Gate: the entry must be 1-280 characters, not only white space.
if (forecast.length < 1 || forecast.length > 280 || forecast.trim().length === 0) {
  throw new Error(`forecast is ${forecast.length} characters, outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", forecast, "utf8");
