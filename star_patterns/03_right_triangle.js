/**
 * Pattern 3: Right-Aligned Triangle (Easy-Medium)
 *
 * Problem:
 * Print a right-aligned triangle with n rows.
 *
 * Example (n = 5):
 *         *
 *       * *
 *     * * *
 *   * * * *
 * * * * * *
 *
 * Approach:
 * - For each row:
 *   1. Print leading spaces.
 *   2. Print stars equal to row number.
 *
 * Time Complexity: O(n^2)
 * Space Complexity: O(n^2) for output string
 */

function rightTriangle(n) {
  let result = "";

  for (let row = 1; row <= n; row++) {
    for (let space = 1; space <= n - row; space++) {
      result += "  ";
    }
    for (let star = 1; star <= row; star++) {
      result += "* ";
    }
    result += "\n";
  }

  return result;
}

const n = 5;
console.log(rightTriangle(n));
