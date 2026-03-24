# 04. Trees and Graphs (Top 5)

## 1) Maximum Depth of Binary Tree (`Easy`)
Problem: Return the maximum depth.

Why this works:
- Depth = `1 + max(leftDepth, rightDepth)`.

Complexity:
- Time: `O(n)`
- Space: `O(h)` recursion stack

```js
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
```

## 2) Validate Binary Search Tree (`Medium`)
Problem: Check whether tree satisfies BST rules.

Why this works:
- Each node must lie inside allowed `(min, max)` range.

Complexity:
- Time: `O(n)`
- Space: `O(h)`

```js
function isValidBST(root) {
  function dfs(node, low, high) {
    if (!node) return true;
    if (!(low < node.val && node.val < high)) return false;
    return dfs(node.left, low, node.val) && dfs(node.right, node.val, high);
  }
  return dfs(root, -Infinity, Infinity);
}
```

## 3) Binary Tree Level Order Traversal (`Medium`)
Problem: Return node values level by level.

Why this works:
- BFS naturally processes nodes by depth.

Complexity:
- Time: `O(n)`
- Space: `O(n)`

```js
function levelOrder(root) {
  if (!root) return [];
  const out = [];
  const q = [root];
  while (q.length) {
    const size = q.length;
    const level = [];
    for (let i = 0; i < size; i++) {
      const node = q.shift();
      level.push(node.val);
      if (node.left) q.push(node.left);
      if (node.right) q.push(node.right);
    }
    out.push(level);
  }
  return out;
}
```

## 4) Number of Islands (`Medium`)
Problem: Count connected components of `'1'` in grid.

Why this works:
- DFS/BFS flood-fill each unvisited land cell once.

Complexity:
- Time: `O(m*n)`
- Space: `O(m*n)` worst-case recursion/queue

```js
function numIslands(grid) {
  const m = grid.length;
  const n = grid[0].length;
  let count = 0;

  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= m || c >= n || grid[r][c] !== "1") return;
    grid[r][c] = "0";
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  }

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === "1") {
        count++;
        dfs(r, c);
      }
    }
  }
  return count;
}
```

## 5) Course Schedule (`Medium`)
Problem: Can all courses be finished given prerequisites?

Why this works:
- This is cycle detection in directed graph.
- Kahn's algorithm (topological sort) succeeds only if no cycle.

Complexity:
- Time: `O(V + E)`
- Space: `O(V + E)`

```js
function canFinish(numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const indeg = Array(numCourses).fill(0);
  for (const [a, b] of prerequisites) {
    graph[b].push(a);
    indeg[a]++;
  }
  const q = [];
  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) q.push(i);
  let done = 0;
  while (q.length) {
    const cur = q.shift();
    done++;
    for (const nxt of graph[cur]) {
      indeg[nxt]--;
      if (indeg[nxt] === 0) q.push(nxt);
    }
  }
  return done === numCourses;
}
```
