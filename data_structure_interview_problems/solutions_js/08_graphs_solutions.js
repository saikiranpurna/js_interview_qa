// 1) Find if Path Exists in Graph
function validPath(n, edges, source, destination) {
  const g = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    g[u].push(v);
    g[v].push(u);
  }
  const seen = new Set([source]);
  const q = [source];
  while (q.length) {
    const cur = q.shift();
    if (cur === destination) return true;
    for (const nxt of g[cur]) {
      if (!seen.has(nxt)) {
        seen.add(nxt);
        q.push(nxt);
      }
    }
  }
  return false;
}

// 2) Number of Islands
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

// 3) Clone Graph
function cloneGraph(node) {
  if (!node) return null;
  const map = new Map();
  const dfs = (cur) => {
    if (map.has(cur)) return map.get(cur);
    const copy = { val: cur.val, neighbors: [] };
    map.set(cur, copy);
    for (const nei of cur.neighbors) copy.neighbors.push(dfs(nei));
    return copy;
  };
  return dfs(node);
}

// 4) Course Schedule
function canFinish(numCourses, prerequisites) {
  const g = Array.from({ length: numCourses }, () => []);
  const indeg = Array(numCourses).fill(0);
  for (const [a, b] of prerequisites) {
    g[b].push(a);
    indeg[a]++;
  }
  const q = [];
  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) q.push(i);
  let done = 0;
  while (q.length) {
    const cur = q.shift();
    done++;
    for (const nxt of g[cur]) {
      indeg[nxt]--;
      if (indeg[nxt] === 0) q.push(nxt);
    }
  }
  return done === numCourses;
}

// 5) Network Delay Time (Dijkstra)
function networkDelayTime(times, n, k) {
  const g = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of times) g[u].push([v, w]);
  const dist = Array(n + 1).fill(Infinity);
  dist[k] = 0;
  const pq = [[0, k]];
  while (pq.length) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, u] = pq.shift();
    if (d !== dist[u]) continue;
    for (const [v, w] of g[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        pq.push([dist[v], v]);
      }
    }
  }
  let ans = 0;
  for (let i = 1; i <= n; i++) {
    if (dist[i] === Infinity) return -1;
    ans = Math.max(ans, dist[i]);
  }
  return ans;
}

console.log("Valid Path:", validPath(3, [[0, 1], [1, 2], [2, 0]], 0, 2));
console.log("Number of Islands:", numIslands([["1", "1", "0"], ["0", "1", "0"], ["0", "0", "1"]]));
const a = { val: 1, neighbors: [] };
const b = { val: 2, neighbors: [] };
a.neighbors = [b];
b.neighbors = [a];
console.log("Clone Graph:", cloneGraph(a).val);
console.log("Course Schedule:", canFinish(2, [[1, 0]]));
console.log(
  "Network Delay:",
  networkDelayTime(
    [
      [2, 1, 1],
      [2, 3, 1],
      [3, 4, 1],
    ],
    4,
    2,
  ),
);
