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
        for (let j = 0; j < input.length - y - i; j++) {
          if (
            input[y + i + j][x + i - j] === "#" &&
            input[y + j][x + i] === "#" &&
            input[y + i][x - j] === "#"
          ) {
            squares.add(`${x},${y},${i},${j}`);
          }
        }
      }
    }
  }
}

console.log(squares.size);
