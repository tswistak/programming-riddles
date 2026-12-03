const fs = require("fs");

const input = fs.readFileSync("./input", "utf8").trim().split("");
// const input = fs.readFileSync("./sample", "utf8").trim().split("");

const pattern = "roygbv";
let current = pattern[0];
let count = 0;

for (const char of input) {
  let steps = pattern.indexOf(char) - pattern.indexOf(current);
  if (steps <= 0) {
    steps += pattern.length;
  }
  count += steps;
  current = char;
}

console.log(count);
