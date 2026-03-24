/**
 * Arrays
 *
 * Definition:
 * - Ordered, index-based collection.
 * - In JS, arrays are dynamic and can hold mixed types.
 *
 * When to use:
 * - Fast index access.
 * - Sequential processing.
 *
 * Core complexities:
 * - Access by index: O(1)
 * - push/pop (end): O(1) amortized
 * - shift/unshift (start): O(n)
 * - insert/delete middle: O(n)
 */

const arr = [10, 20, 30];

// Read and update
console.log("Index 1:", arr[1]); // 20
arr[1] = 25;
console.log("After update:", arr); // [10, 25, 30]

// Insertions
arr.push(40); // end
arr.unshift(5); // start (costly for large arrays)
arr.splice(2, 0, 15); // insert at index 2
console.log("After insertions:", arr);

// Deletions
arr.pop(); // remove end
arr.shift(); // remove start
arr.splice(1, 1); // remove 1 element at index 1
console.log("After deletions:", arr);

// Traversal
console.log("Traversal:");
for (const value of arr) {
  console.log(value);
}

// Common interview pattern: two-pointer reverse
function reverseInPlace(nums) {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    [nums[left], nums[right]] = [nums[right], nums[left]];
    left++;
    right--;
  }
  return nums;
}

console.log("Reverse:", reverseInPlace([1, 2, 3, 4, 5]));
