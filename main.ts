import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "In 2027 Bitcoin hits $1,000,000 and you own exactly none of it — you panic-sold at $42,000 in December, then FOMO'd back in at $900,000.";

// Gate guard: the entry must be exactly one line of 1-200 chars naming
// Bitcoin and 2027. This only validates; the bytes written below are unchanged.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`invalid line length ${LINE.length}`);
}
if (!/Bitcoin/i.test(LINE) || !/2027/.test(LINE)) {
  throw new Error("line must name Bitcoin and 2027");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
