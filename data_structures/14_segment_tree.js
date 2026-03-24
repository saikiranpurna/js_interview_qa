/**
 * Segment Tree (Range Query + Point Update)
 *
 * Use cases:
 * - Range sum/min/max queries with updates
 *
 * Complexities:
 * - Build: O(n)
 * - Query range: O(log n)
 * - Update index: O(log n)
 * - Space: O(4n)
 */

class SegmentTree {
  constructor(arr) {
    this.n = arr.length;
    this.tree = Array(4 * this.n).fill(0);
    this.build(arr, 1, 0, this.n - 1);
  }

  build(arr, node, left, right) {
    if (left === right) {
      this.tree[node] = arr[left];
      return;
    }
    const mid = Math.floor((left + right) / 2);
    this.build(arr, node * 2, left, mid);
    this.build(arr, node * 2 + 1, mid + 1, right);
    this.tree[node] = this.tree[node * 2] + this.tree[node * 2 + 1];
  }

  query(qLeft, qRight, node = 1, left = 0, right = this.n - 1) {
    if (qRight < left || right < qLeft) return 0;
    if (qLeft <= left && right <= qRight) return this.tree[node];
    const mid = Math.floor((left + right) / 2);
    return (
      this.query(qLeft, qRight, node * 2, left, mid) +
      this.query(qLeft, qRight, node * 2 + 1, mid + 1, right)
    );
  }

  update(index, value, node = 1, left = 0, right = this.n - 1) {
    if (left === right) {
      this.tree[node] = value;
      return;
    }
    const mid = Math.floor((left + right) / 2);
    if (index <= mid) this.update(index, value, node * 2, left, mid);
    else this.update(index, value, node * 2 + 1, mid + 1, right);
    this.tree[node] = this.tree[node * 2] + this.tree[node * 2 + 1];
  }
}

const arr = [2, 1, 5, 3, 4];
const st = new SegmentTree(arr);
console.log("Sum [1..3]:", st.query(1, 3)); // 1+5+3 = 9
st.update(2, 10);
console.log("After update index 2 to 10, Sum [1..3]:", st.query(1, 3)); // 14
