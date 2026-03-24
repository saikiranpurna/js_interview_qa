/**
 * Pattern 9: Butterfly Pattern (Advanced)
 *
 * Problem:
 * Print a butterfly shape with:
 * - Increasing stars in top half
 * - Decreasing stars in bottom half
 * - Spaces in the middle
 *
 * Example (n = 4):
 * *             *
 * * *         * *
 * * * *     * * *
 * * * * * * * * *
 * * * * * * * * *
 * * * *     * * *
 * * *         * *
 * *             *
 *
 * Approach:
 * - Top half row i:
 *   left stars = i
 *   middle spaces = 2 * (n - i)
 *   right stars = i
 * - Bottom half mirrors top half.
 *
 * Time Complexity: O(n^2)
 * Space Complexity: O(n^2) for output string
 */

function butterflyPattern(n) {
  let result = "";

  for (let row = 1; row <= n; row++) {
    for (let star = 1; star <= row; star++) {
      result += "* ";
    }

    for (let space = 1; space <= 2 * (n - row); space++) {
      result += "  ";
    }

    for (let star = 1; star <= row; star++) {
      result += "* ";
    }

    result += "\n";
  }

  for (let row = n; row >= 1; row--) {
    for (let star = 1; star <= row; star++) {
      result += "* ";
    }

    for (let space = 1; space <= 2 * (n - row); space++) {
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
console.log(butterflyPattern(n));
