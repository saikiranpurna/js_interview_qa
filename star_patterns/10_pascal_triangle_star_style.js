/**
 * Pattern 10: Pascal Triangle Star Style (Advanced Logic)
 *
 * Problem:
 * Print rows like Pascal's triangle, but map values to stars.
 * If value is odd -> print "*"
 * If value is even -> print " "
 *
 * Example (n = 6) gives a Sierpinski-like pattern.
 *
 * Why this is advanced:
 * - It combines math (binomial coefficients) with pattern printing.
 * - It is a common interview extension after basic star problems.
 *
 * Approach:
 * - Build each row's binomial values using:
 *   C(row, col) = C(row, col - 1) * (row - col + 1) / col
 * - Print "*" for odd values, space for even values.
 *
 * Time Complexity: O(n^2)
 * Space Complexity: O(n^2) for output string
 */

function pascalStarPattern(n) {
  let result = "";

  for (let row = 0; row < n; row++) {
    for (let space = 0; space < n - row - 1; space++) {
      result += " ";
    }

    let value = 1;
    for (let col = 0; col <= row; col++) {
      result += value % 2 === 1 ? "* " : "  ";
      value = (value * (row - col)) / (col + 1);
    }

    result += "\n";
  }

  return result;
}

const n = 8;
console.log(pascalStarPattern(n));
