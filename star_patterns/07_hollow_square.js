/**
 * Pattern 7: Hollow Square (Medium-Advanced)
 *
 * Problem:
 * Print a square where:
 * - Border is stars
 * - Inside is spaces
 *
 * Example (n = 5):
 * * * * * *
 * *       *
 * *       *
 * *       *
 * * * * * *
 *
 * Approach:
 * - If current cell is on border, print star.
 * - Else print spaces.
 *
 * Border condition:
 * row === 1 || row === n || col === 1 || col === n
 *
 * Time Complexity: O(n^2)
 * Space Complexity: O(n^2) for output string
 */

function hollowSquare(n) {
  let result = "";

  for (let row = 1; row <= n; row++) {
    for (let col = 1; col <= n; col++) {
      if (row === 1 || row === n || col === 1 || col === n) {
        result += "* ";
      } else {
        result += "  ";
      }
    }
    result += "\n";
  }

  return result;
}

const n = 6;
console.log(hollowSquare(n));
