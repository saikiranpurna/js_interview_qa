/**
 * Pattern 6: Diamond (Medium-Advanced)
 *
 * Problem:
 * Print a diamond by combining:
 * - Top full pyramid
 * - Bottom inverted pyramid (without repeating middle row)
 *
 * Example (n = 4):
 *       *
 *     * * *
 *   * * * * *
 * * * * * * * *
 *   * * * * *
 *     * * *
 *       *
 *
 * Approach:
 * - Build the top half from 1 to n.
 * - Build the bottom half from n-1 to 1.
 *
 * Time Complexity: O(n^2)
 * Space Complexity: O(n^2) for output string
 */

function diamond(n) {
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

  for (let row = n - 1; row >= 1; row--) {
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
console.log(diamond(n));
