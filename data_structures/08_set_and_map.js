/**
 * Set and Map (Built-in hash-based structures in JS)
 *
 * Set:
 * - Stores unique values only.
 * - Useful for deduplication and membership checks.
 *
 * Map:
 * - Stores key-value pairs.
 * - Keys can be any type (objects, functions, primitives).
 *
 * Average complexities:
 * - add/set/get/has/delete: O(1)
 */

// Set examples
const nums = [1, 2, 2, 3, 4, 4, 5];
const unique = [...new Set(nums)];
console.log("Unique:", unique); // [1,2,3,4,5]

const seen = new Set();
seen.add("apple");
seen.add("banana");
console.log("Has apple:", seen.has("apple"));
seen.delete("banana");
console.log("Set size:", seen.size);

// Map examples
const userA = { id: 1 };
const userB = { id: 2 };
const scores = new Map();
scores.set(userA, 95);
scores.set(userB, 88);
console.log("Score userA:", scores.get(userA)); // 95
console.log("Map has userB:", scores.has(userB)); // true

// Interview pattern: frequency counter
function frequencyMap(str) {
  const freq = new Map();
  for (const ch of str) {
    freq.set(ch, (freq.get(ch) || 0) + 1);
  }
  return freq;
}

console.log("Frequency of 'mississippi':", [...frequencyMap("mississippi")]);
