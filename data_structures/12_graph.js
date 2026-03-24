/**
 * Graph (Adjacency List)
 *
 * Graph terms:
 * - Vertex (node), Edge (connection)
 * - Directed/Undirected
 * - Weighted/Unweighted
 *
 * Representation used:
 * - Map<vertex, Set<neighbor>>
 *
 * Includes:
 * - addVertex, addEdge
 * - BFS
 * - DFS (iterative)
 */

class Graph {
  constructor() {
    this.adj = new Map();
  }

  addVertex(v) {
    if (!this.adj.has(v)) this.adj.set(v, new Set());
  }

  addEdge(a, b, undirected = true) {
    this.addVertex(a);
    this.addVertex(b);
    this.adj.get(a).add(b);
    if (undirected) this.adj.get(b).add(a);
  }

  bfs(start) {
    if (!this.adj.has(start)) return [];
    const visited = new Set([start]);
    const queue = [start];
    const order = [];
    while (queue.length) {
      const node = queue.shift();
      order.push(node);
      for (const nei of this.adj.get(node)) {
        if (!visited.has(nei)) {
          visited.add(nei);
          queue.push(nei);
        }
      }
    }
    return order;
  }

  dfsIterative(start) {
    if (!this.adj.has(start)) return [];
    const visited = new Set();
    const stack = [start];
    const order = [];
    while (stack.length) {
      const node = stack.pop();
      if (visited.has(node)) continue;
      visited.add(node);
      order.push(node);
      const neighbors = [...this.adj.get(node)];
      for (let i = neighbors.length - 1; i >= 0; i--) {
        if (!visited.has(neighbors[i])) stack.push(neighbors[i]);
      }
    }
    return order;
  }
}

const g = new Graph();
g.addEdge("A", "B");
g.addEdge("A", "C");
g.addEdge("B", "D");
g.addEdge("C", "E");
console.log("BFS from A:", g.bfs("A"));
console.log("DFS from A:", g.dfsIterative("A"));
