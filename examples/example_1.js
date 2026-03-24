/**
 * Explaining Array delete Operator Behavior:
 * 
 * 1. The 'delete' operator removes the value from an object property but not the key itself.
 * 2. In an array, this creates a "hole" (sparse array). Index 2 becomes 'empty'.
 * 3. Array elements are NOT re-indexed; values at index 3, 4, etc. do NOT move.
 */
let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; // Initial length is 10

// Deletes the value at index 2, but keeps the "slot" in the array.
delete nums[2]; 

/**
 * nums.length is still 10 because:
 * - length is defined as (highest_index + 1).
 * - Since the element at index 9 still exists, the length remains 10.
 */
console.log(nums.length); // Output: 10

/**
 * Output: [1, 2, <1 empty item>, 4, 5, 6, 7, 8, 9, 10]
 * Methods like .map() or .forEach() will skip this empty slot.
 * Use .splice(2, 1) if you want to remove the element and update the length.
 */
console.log(nums);

// ================================================================================

/**
 * Interview Question 2: How do iteration methods treat "holes"?
 * Answer: Array methods (forEach, map, filter, every, some) SKIP holes.
 *        for...of and [...spread] treat them as 'undefined'.
 */
let arr = [1, , 3]; // index 1 is a "hole"

console.log("Using forEach:");
arr.forEach(x => console.log(x));  // Output: 1, 3 (skips the hole!)

console.log("Using for...of:");
for (let val of arr) {
  console.log(val);                // Output: 1, undefined, 3
}

// ================================================================================

/**
 * Interview Question 3: delete vs in operator
 * Scenario: Check if index exists vs if value is undefined.
 */
let testArr = ["a", "b", "c"];
delete testArr[1];

console.log(testArr[1] === undefined); // true
console.log(1 in testArr);              // false (the index property itself was removed)

// contrast this with setting a value to undefined:
testArr[2] = undefined;
console.log(2 in testArr);              // true (the index exists, but its value is undefined)

// ================================================================================

/**
 * Interview Question 4: Truncating an array via .length
 * Scenario: What happens if you set a smaller length manualy?
 */
let longArr = [1, 2, 3, 4, 5];
longArr.length = 3; // Permanently truncates the array
console.log(longArr); // [1, 2, 3]

longArr.length = 5; // Resizing back adds holes, not the original values!
console.log(longArr); // [1, 2, 3, <2 empty items>]

// ================================================================================

/**
 * FIX: To remove an element properly, use .splice()
 */
let myArr = ["A", "B", "C"];
myArr.splice(1, 1); // Remove 1 element at index 1
console.log(myArr); // ["A", "C"] (length is 2, no holes)

// ================================================================================

/**
 * Interview Question 5: indexOf vs includes
 * Scenario: Which one can "see" a hole?
 */
let sparseArr = [1, , 3];

// ES5: indexOf skips holes or returns -1 for undefined if the key doesn't exist.
console.log(sparseArr.indexOf(undefined)); // -1 (it skips the index)

// ES6: includes TREATS holes as 'undefined'
console.log(sparseArr.includes(undefined)); // true (it treats the hole as the value undefined)

// ================================================================================

/**
 * Interview Question 6: Spreading and Array.from
 * Scenario: Convert a sparse array into a dense one.
 */
let arrWithHoles = ["X", , "Y"];

// The spread operator [...] fills holes with 'undefined'
let denseArr = [...arrWithHoles];
console.log(denseArr); // ["X", undefined, "Y"] (Length is 3, indexes are dense)

// Array.from() also fills holes with 'undefined'
let alsoDense = Array.from(arrWithHoles);
console.log(alsoDense); // ["X", undefined, "Y"]

// ================================================================================

/**
 * Interview Question 7: Object.keys() on Sparse Arrays
 * Answer: Object.keys() only returns the keys that physically exist.
 */
let mySparse = ["a", , "b"];
console.log(Object.keys(mySparse)); // ["0", "2"] (index "1" is ignored because it was deleted)

