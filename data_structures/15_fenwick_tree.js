/**
 * Fenwick Tree (Binary Indexed Tree)
 *
 * Supports:
 * - Point updates
 * - Prefix sum queries
 * - Range sum via prefix(r) - prefix(l-1)
 *
 * Complexities:
 * - update: O(log n)
 * - prefixSum: O(log n)
 * - rangeSum: O(log n)
 * - Space: O(n)
 */

class FenwickTree {
  constructor(size) {
    this.n = size;
    this.bit = Array(size + 1).fill(0);
  }

  update(index, delta) {
    for (let i = index + 1; i <= this.n; i += i & -i) {
      this.bit[i] += delta;
    }
  }

  prefixSum(index) {
    let sum = 0;
    for (let i = index + 1; i > 0; i -= i & -i) {
      sum += this.bit[i];
    }
    return sum;
  }

  rangeSum(left, right) {
    if (left > right) return 0;
    return this.prefixSum(right) - (left > 0 ? this.prefixSum(left - 1) : 0);
  }
}

const ft = new FenwickTree(6);
const nums = [3, 2, 1, 5, 6, 4];
nums.forEach((value, index) => ft.update(index, value));
console.log("Prefix sum [0..3]:", ft.prefixSum(3)); // 11
console.log("Range sum [2..5]:", ft.rangeSum(2, 5)); // 16
ft.update(3, 2); // nums[3] += 2 => 7
console.log("Range sum [2..5] after update:", ft.rangeSum(2, 5)); // 18
