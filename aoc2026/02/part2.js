const fs = require("fs");

const input = fs.readFileSync("./input", "utf8").trim().split("");
// const input = fs.readFileSync("./sample", "utf8").trim().split("");

const pattern = "roygbv";

const grouped = Object.groupBy(input, (char) => char);
const counts = Object.fromEntries(
  Object.entries(grouped).map(([char, arr]) => [char, arr.length]),
);
const distances = Object.fromEntries(
  Object.entries(counts).map(([char]) => [char, 0]),
);
let skipped = 0;
for (let i = 0; i < pattern.length; i++) {
  const count = counts[pattern[i]] || 0;
  if (count === 0) {
    skipped++;
    distances[pattern[i]] = 0;
    continue;
  }
  let skip = 0;
  let subtract = 0;
  if (i > 0) {
    subtract = 1;
    skip = pattern.length - subtract - skipped;
  }
  skipped = 0;
  distances[pattern[i]] = skip + (count - subtract) * pattern.length;
}

const count = Object.values(distances).reduce((a, b) => a + b, 0);

console.log(count);
