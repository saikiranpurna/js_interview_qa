// 1) Number of Connected Components in Undirected Graph (DSU)
class DSU {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = Array(n).fill(0);
    this.count = n;
  }
  find(x) {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }
  union(a, b) {
    let ra = this.find(a);
    let rb = this.find(b);
    if (ra === rb) return false;
    if (this.rank[ra] < this.rank[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    if (this.rank[ra] === this.rank[rb]) this.rank[ra]++;
    this.count--;
    return true;
  }
}
function countComponents(n, edges) {
  const dsu = new DSU(n);
  for (const [u, v] of edges) dsu.union(u, v);
  return dsu.count;
}

// 2) Redundant Connection
function findRedundantConnection(edges) {
  const dsu = new DSU(edges.length + 1);
  for (const [u, v] of edges) {
    if (!dsu.union(u, v)) return [u, v];
  }
  return [];
}

// 3) Range Sum Query - Mutable (Fenwick)
class NumArray {
  constructor(nums) {
    this.n = nums.length;
    this.arr = [...nums];
    this.bit = Array(this.n + 1).fill(0);
    for (let i = 0; i < this.n; i++) this.add(i + 1, nums[i]);
  }
  add(i, delta) {
    while (i <= this.n) {
      this.bit[i] += delta;
      i += i & -i;
    }
  }
  prefix(i) {
    let sum = 0;
    while (i > 0) {
      sum += this.bit[i];
      i -= i & -i;
    }
    return sum;
  }
  update(index, val) {
    const delta = val - this.arr[index];
    this.arr[index] = val;
    this.add(index + 1, delta);
  }
  sumRange(left, right) {
    return this.prefix(right + 1) - this.prefix(left);
  }
}

// 4) Count of Smaller Numbers After Self (Fenwick + compression)
function countSmaller(nums) {
  const sorted = [...new Set(nums)].sort((a, b) => a - b);
  const rank = new Map(sorted.map((v, i) => [v, i + 1]));
  const bit = Array(sorted.length + 2).fill(0);
  function add(i) {
    while (i < bit.length) {
      bit[i] += 1;
      i += i & -i;
    }
  }
  function sum(i) {
    let s = 0;
    while (i > 0) {
      s += bit[i];
      i -= i & -i;
    }
    return s;
  }
  const res = Array(nums.length);
  for (let i = nums.length - 1; i >= 0; i--) {
    const r = rank.get(nums[i]);
    res[i] = sum(r - 1);
    add(r);
  }
  return res;
}

// 5) Corporate Flight Bookings (difference array)
function corpFlightBookings(bookings, n) {
  const diff = Array(n + 1).fill(0);
  for (const [l, r, seats] of bookings) {
    diff[l - 1] += seats;
    if (r < n) diff[r] -= seats;
  }
  const out = Array(n).fill(0);
  out[0] = diff[0];
  for (let i = 1; i < n; i++) out[i] = out[i - 1] + diff[i];
  return out;
}

console.log("Connected Components:", countComponents(5, [[0, 1], [1, 2], [3, 4]]));
console.log("Redundant Connection:", findRedundantConnection([[1, 2], [1, 3], [2, 3]]));
const numArray = new NumArray([1, 3, 5]);
console.log("Range Sum Query:", numArray.sumRange(0, 2));
numArray.update(1, 2);
console.log("After Update:", numArray.sumRange(0, 2));
console.log("Count Smaller:", countSmaller([5, 2, 6, 1]));
console.log("Flight Bookings:", corpFlightBookings([[1, 2, 10], [2, 3, 20], [2, 5, 25]], 5));
