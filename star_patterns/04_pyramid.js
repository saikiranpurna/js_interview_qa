/**
 * Pattern 4: Full Pyramid (Medium)
 *
 * Problem:
 * Print a centered full pyramid.
 *
 * Example (n = 5):
 *         *
 *       * * *
 *     * * * * *
 *   * * * * * * *
 * * * * * * * * * *
 *
 * Approach:
 * - Each row has:
 *   1. Leading spaces (n - row)
 *   2. Stars (2 * row - 1)
 *
 * Time Complexity: O(n^2)
 * Space Complexity: O(n^2) for output string
 */

function fullPyramid(n) {
  let result = "";

  for (let row = 1; row <= n; row++) {
    for (let space = 1; space <= n - row; space++) {
      result += "  ";
    }
    for (let star = 1; star <= 2 * row - 1; star++) {
      result += "* ";
    }
    result += "\n";
  }

  return result;
}

const n = 5;
console.log(fullPyramid(n));
