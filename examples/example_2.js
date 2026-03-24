/**
 * Understanding Logical Operators (&& and ||) & Short-circuiting:
 * 
 * 1. Logical AND (&&): 
 *    - Returns the FIRST falsy value (0, "", null, undefined, NaN, false).
 *    - If all are truthy, returns the LAST value.
 * 
 * 2. Logical OR (||): 
 *    - Returns the FIRST truthy value.
 *    - If all are falsy, returns the LAST value.
 * 
 * 3. Operator Precedence: 
 *    - && is evaluated BEFORE ||.
 */

// Basic Boolean Comparison
console.log(10 > 5 && 5 > 2); // true (both are true)
console.log(10 > 5 && 5 < 2); // false (right side is false)
console.log(10 < 5 && 5 > 2); // false (left side is false)
console.log(10 < 5 && 5 < 2); // false (both are false)

console.log(10 > 5 || 5 > 2); // true (both are true)
console.log(10 > 5 || 5 < 2); // true (at least one is true)
console.log(10 < 5 || 5 > 2); // true (at least one is true)
console.log(10 < 5 || 5 < 2); // false (both are false)

// Precedence with Truthy/Falsy values
// Calculation: (5 && 0) evaluates to 0. Then 0 || 7 evaluates to 7.
console.log((5 && 0) || 7);        // Output: 7

// Calculation: (5 && 0) -> 0. (7 && 9) -> 9. Then 0 || 9 evaluates to 9.
console.log((5 && 0) || (7 && 9)); // Output: 9

/**
 * Why the following all return 9:
 * 1. (5 && 0) is 0
 * 2. (7 && 9) is 9
 * 3. Any further || (10), || (11), etc., will return 9 because 
 *    once the first TRUE value (9) is found in an OR string, 
 *    it short-circuits and ignores everything else.
 */
console.log((5 && 0) || (7 && 9) || 10);             // Output: 9
console.log((5 && 0) || (7 && 9) || (10 && 11));     // Output: 9
console.log((5 && 0) || (7 && 9) || (10 && 11) || 12); // Output: 9

// This pattern repeats regardless of how many values you add after the first truthy value (9).
console.log(
  (5 && 0) || (7 && 9) || (10 && 11) || (12 && 13) || (14 && 15) || 16,
); // Output: 9
