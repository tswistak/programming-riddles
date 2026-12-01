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

let top3 = null;
let top2 = null;
let top1 = null;

for (const [value, count] of counts.entries()) {
  if (top1 === null || count > top1.count) {
    top3 = top2;
    top2 = top1;
    top1 = { value, count };
  } else if (top2 === null || count > top2.count) {
    top3 = top2;
    top2 = { value, count };
  } else if (top3 === null || count > top3.count) {
    top3 = { value, count };
  }
}

const result = top1.value * top2.value * top3.value;
console.log(result);
