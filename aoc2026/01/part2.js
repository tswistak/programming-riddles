const fs = require("fs");

const input = fs.readFileSync("./input", "utf8").trim().split("\n").map(Number);
// const input = fs
//   .readFileSync("./sample", "utf8")
//   .trim()
//   .split("\n")
//   .map(Number);

const counts = new Map();

for (const value of input) {
  counts.set(value, (counts.get(value) || 0) + 1);
}

let bottom3 = null;
let bottom2 = null;
let bottom1 = null;

for (const [value, count] of counts.entries()) {
  if (bottom1 === null || count < bottom1.count) {
    bottom3 = bottom2;
    bottom2 = bottom1;
    bottom1 = { value, count };
  } else if (bottom2 === null || count < bottom2.count) {
    bottom3 = bottom2;
    bottom2 = { value, count };
  } else if (bottom3 === null || count < bottom3.count) {
    bottom3 = { value, count };
  }
}

const result = bottom1.value * bottom2.value * bottom3.value;
console.log(result);
