/**
 * Pattern 8: Hollow Pyramid (Advanced)
 *
 * Problem:
 * Print a hollow pyramid:
 * - First and last stars of each row are visible
 * - Last row is completely filled with stars
 *
 * Example (n = 5):
 *         *
 *       *   *
 *     *       *
 *   *           *
 * * * * * * * * * *
 *
 * Approach:
 * - For each row, loop through columns from 1 to (2*n - 1).
 * - Print star when:
 *   1. col is left boundary of this row
 *   2. col is right boundary of this row
 *   3. row is the last row
 *
 * Time Complexity: O(n^2)
 * Space Complexity: O(n^2) for output string
 */

function hollowPyramid(n) {
  let result = "";
  const totalCols = 2 * n - 1;

  for (let row = 1; row <= n; row++) {
    const left = n - row + 1;
    const right = n + row - 1;

    for (let col = 1; col <= totalCols; col++) {
      if (col === left || col === right || row === n) {
        result += "* ";
      } else {
        result += "  ";
      }
    }
    result += "\n";
  }

  return result;
}

const n = 5;
console.log(hollowPyramid(n));
