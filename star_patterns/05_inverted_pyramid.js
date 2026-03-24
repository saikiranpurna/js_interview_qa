/**
 * Pattern 5: Inverted Pyramid (Medium)
 *
 * Problem:
 * Print an inverted centered pyramid.
 *
 * Example (n = 5):
 * * * * * * * * * *
 *   * * * * * * *
 *     * * * * *
 *       * * *
 *         *
 *
 * Approach:
 * - Start with widest row and reduce stars each row.
 * - Row i has:
 *   1. Leading spaces (i - 1)
 *   2. Stars (2 * (n - i) + 1)
 *
 * Time Complexity: O(n^2)
 * Space Complexity: O(n^2) for output string
 */

function invertedPyramid(n) {
  let result = "";

  for (let row = 1; row <= n; row++) {
    for (let space = 1; space < row; space++) {
      result += "  ";
    }
    for (let star = 1; star <= 2 * (n - row) + 1; star++) {
      result += "* ";
    }
    result += "\n";
  }

  return result;
}

const n = 5;
console.log(invertedPyramid(n));
