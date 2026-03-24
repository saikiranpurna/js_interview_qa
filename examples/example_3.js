/**
 * JavaScript Array.prototype.sort() Gotcha:
 *
 * 1. Default Behavior: sort() converts elements to STRINGS and compares them
 *    lexicographically (dictionary order) based on UTF-16 code units.
 * 2. Result: "20" comes before "3" because "2" is less than "3" in character order.
 */
const x = [3, 1, 20].sort();

/**
 * Output: [1, 20, 3]
 * This is because strings "1", "20", and "3" are sorted alphabetically.
 */
console.log(x);
// ================================================================================
/**
 * FIX: To sort numerically, provide a compare function:
 * (a, b) => a - b
 *
 * - If result is < 0: a comes first.
 * - If result is > 0: b comes first.
 * - If result is 0: nothing changes.
 */
const xCorrected = [3, 1, 20].sort((a, b) => a - b);
console.log(xCorrected); // Output: [1, 3, 20]

// ================================================================================

/**
 * Interview Question 2: Is sort() immutable?
 * Answer: NO. It is an IN-PLACE operation.
 */
let original = [10, 5, 8];
let sortedCopy = original.sort((a, b) => a - b);

console.log(original); // [5, 8, 10] - The ORIGINAL was changed!
console.log(sortedCopy); // [5, 8, 10]

/**
 * FIX: To keep the original array, use the spread operator [...arr] or toSorted()
 * (toSorted() is modern but requires node 20+ or modern browser)
 */
let originalArr = [10, 5, 8];
let realCopy = [...originalArr].sort((a, b) => a - b);
// Now originalArr remains [10, 5, 8]

// ================================================================================

/**
 * Interview Question 3: Sorting an Array of Objects
 * Scenario: Sort users by age.
 */
const users = [
  { name: "John", age: 30 },
  { name: "Alice", age: 25 },
  { name: "Bob", age: 35 },
];

users.sort((a, b) => a.age - b.age);
console.log(users); // Output: Alice (25), John (30), Bob (35)

// ================================================================================

/**
 * Interview Question 4: Case Sensitive Sorting
 * Answer: Capital letters (A: 65) come before lowercase (a: 97) in UTF-16.
 */
const fruits = ["banana", "Apple", "cherry"];
fruits.sort();
console.log(fruits); // Output: ["Apple", "banana", "cherry"]

/**
 * FIX for Case-Insensitive Sort:
 * Use .localeCompare() for robust string comparison.
 */
fruits.sort((a, b) => a.localeCompare(b));
console.log(fruits); // Output: ["Apple", "banana", "cherry"] (Correct local order)

// ================================================================================

/**
 * Interview Question 5: How does sort() handle undefined and null?
 * Answer: undefined elements are ALWAYS moved to the END of the array
 *        and they DO NOT invoke the compare function.
 *        null is treated as a string "null" by default!
 */
let messyArr = [10, undefined, 5, null, 2];
console.log(messyArr.sort()); // [10, 2, 5, null, undefined]

// ================================================================================

/**
 * Interview Question 6: Sorting by Multiple Criteria
 * Scenario: Sort by 'score' (descending) and then by 'name' (ascending).
 */
const players = [
  { name: "John", score: 50 },
  { name: "Alice", score: 80 },
  { name: "Bob", score: 50 },
];

players.sort((a, b) => {
  if (b.score !== a.score) {
    return b.score - a.score; // First, sort by score descending
  }
  return a.name.localeCompare(b.name); // Then, sort by name ascending
});

console.log(players); // Alice (80), Bob (50), John (50)

// ================================================================================

/**
 * Interview Question 7: What is a "Stable" Sort?
 * 
 * Answer: A stable sort keeps the original relative order of items with identical values.
 * Since ES2019, JavaScript's Array.prototype.sort() is GUARANTEED to be stable.
 * 
 * Why it matters: It allows for multi-level sorting. For example, if you sort by 'name'
 * first and then by 'score', a stable sort ensures that for players with the same
 * 'score', their 'name' order is preserved.
 */
const players_test = [
  { name: "John",    score: 50 },
  { name: "Alice",   score: 80 },
  { name: "Bob",     score: 50 },
  { name: "Charlie", score: 50 },
];

// John, Bob, and Charlie all have score 50.
// A stable sort ensures they stay in their original relative order: John -> Bob -> Charlie.
players_test.sort((a, b) => a.score - b.score);

console.log(players_test);
/**
 * Output:
 * [
 *   { name: "John",    score: 50 },
 *   { name: "Bob",     score: 50 },
 *   { name: "Charlie", score: 50 },
 *   { name: "Alice",   score: 80 }
 * ]
 */

// ================================================================================

/**
 * Interview Question 8: Sorting with Custom Logic (e.g., "Odd before Even")
 * Scenario: Sort numbers so all odd numbers come first, then all even numbers.
 */
const mixedNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

mixedNumbers.sort((a, b) => {
  const aIsOdd = a % 2 !== 0;
  const bIsOdd = b % 2 !== 0;

  if (aIsOdd && !bIsOdd) {
    return -1; // a (odd) comes before b (even)
  } else if (!aIsOdd && bIsOdd) {
    return 1; // b (even) comes before a (odd)
  } else {
    return 0; // both are odd or both are even, keep original order (stable)
  }
});

console.log(mixedNumbers); // [1, 3, 5, 7, 9, 2, 4, 6, 8, 10]
