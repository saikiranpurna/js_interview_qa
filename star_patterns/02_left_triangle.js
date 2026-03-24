/**
 * Pattern 2: Left-Aligned Triangle (Easy)
 *
 * Problem:
 * Print a left-aligned triangle with n rows.
 *
 * Example (n = 5):
 * *
 * * *
 * * * *
 * * * * *
 * * * * * *
 *
 * Approach:
 * - Row number decides how many stars to print.
 * - Row 1 has 1 star, row 2 has 2 stars, and so on.
 *
 * Time Complexity: O(n^2)
 * Space Complexity: O(n^2) for output string
 */

function leftTriangle(n) {
  let result = "";

  for (let row = 1; row <= n; row++) {
    for (let col = 1; col <= row; col++) {
      result += "* ";
    }
    result += "\n";
  }

  return result;
}

const n = 5;
console.log(leftTriangle(n));
