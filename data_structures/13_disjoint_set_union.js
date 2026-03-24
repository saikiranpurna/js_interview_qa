/**
 * Disjoint Set Union (Union-Find)
 *
 * Use cases:
 * - Connectivity queries
 * - Cycle detection in undirected graph
 * - Kruskal's MST algorithm
 *
 * Optimizations:
 * - Path compression
 * - Union by rank
 *
 * Amortized complexity:
 * - find/union: almost O(1), specifically O(alpha(n))
 */

class DSU {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = Array(n).fill(0);
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]);
    }
    return this.parent[x];
  }

  union(a, b) {
    const rootA = this.find(a);
    const rootB = this.find(b);
    if (rootA === rootB) return false;

    if (this.rank[rootA] < this.rank[rootB]) {
      this.parent[rootA] = rootB;
    } else if (this.rank[rootA] > this.rank[rootB]) {
      this.parent[rootB] = rootA;
    } else {
      this.parent[rootB] = rootA;
      this.rank[rootA]++;
    }
    return true;
  }

  connected(a, b) {
    return this.find(a) === this.find(b);
  }
}

const dsu = new DSU(7);
dsu.union(0, 1);
dsu.union(1, 2);
dsu.union(3, 4);
console.log("0 connected 2:", dsu.connected(0, 2)); // true
console.log("0 connected 4:", dsu.connected(0, 4)); // false
dsu.union(2, 4);
console.log("0 connected 4 after union:", dsu.connected(0, 4)); // true
