/**
 * Pattern 1: Solid Square (Easy)
 *
 * Problem:
 * Print an n x n square of stars.
 *
 * Example (n = 4):
 * * * * *
 * * * * *
 * * * * *
 * * * * *
 *
 * Approach:
 * - Outer loop controls rows.
 * - Inner loop adds n stars in each row.
 *
 * Time Complexity: O(n^2)
 * Space Complexity: O(n^2) for output string
 */

function solidSquare(n) {
  let result = "";

  for (let row = 1; row <= n; row++) {
    for (let col = 1; col <= n; col++) {
      result += "* ";
    }
    result += "\n";
  }

  return result;
}

const n = 5;
console.log(solidSquare(n));
