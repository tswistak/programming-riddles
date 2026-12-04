const fs = require("fs");

const input = fs
  .readFileSync("./input", "utf8")
  .trim()
  .split("\n")
  .map((row) => row.split(""));
// const input = fs
//   .readFileSync("./sample", "utf8")
//   .trim()
//   .split("\n")
//   .map((row) => row.split(""));

const squares = new Set();

for (let y = 0; y < input.length; y++) {
  for (let x = 0; x < input[y].length; x++) {
    if (input[y][x] === "#") {
      for (let i = 1; i < input.length - y; i++) {
        if (
          input[y + i][x + i] === "#" &&
          input[y][x + i] === "#" &&
          input[y + i][x] === "#"
        ) {
          squares.add(`${x},${y},${i}`);
        }
      }
    }
  }
}

console.log(squares.size);
