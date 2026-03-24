# 05. Heap, Backtracking and DP (Top 5)

## 1) Kth Largest Element in an Array (`Medium`)
Problem: Return kth largest element.

Why this works:
- Maintain min-heap of size `k`.
- Heap top is kth largest after processing all elements.

Complexity:
- Time: `O(n log k)`
- Space: `O(k)`

```js
class MinHeap {
  constructor() {
    this.a = [];
  }
  push(x) {
    this.a.push(x);
    this.up(this.a.length - 1);
  }
  pop() {
    if (this.a.length === 1) return this.a.pop();
    const top = this.a[0];
    this.a[0] = this.a.pop();
    this.down(0);
    return top;
  }
  top() {
    return this.a[0];
  }
  size() {
    return this.a.length;
  }
  up(i) {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.a[p] <= this.a[i]) break;
      [this.a[p], this.a[i]] = [this.a[i], this.a[p]];
      i = p;
    }
  }
  down(i) {
    const n = this.a.length;
    while (true) {
      let s = i;
      const l = i * 2 + 1;
      const r = i * 2 + 2;
      if (l < n && this.a[l] < this.a[s]) s = l;
      if (r < n && this.a[r] < this.a[s]) s = r;
      if (s === i) break;
      [this.a[i], this.a[s]] = [this.a[s], this.a[i]];
      i = s;
    }
  }
}

function findKthLargest(nums, k) {
  const h = new MinHeap();
  for (const x of nums) {
    h.push(x);
    if (h.size() > k) h.pop();
  }
  return h.top();
}
```

## 2) Top K Frequent Elements (`Medium`)
Problem: Return `k` most frequent numbers.

Why this works:
- Count frequencies with map.
- Use bucket sort or heap; below uses bucket sort.

Complexity:
- Time: `O(n)`
- Space: `O(n)`

```js
function topKFrequent(nums, k) {
  const freq = new Map();
  for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);
  const buckets = Array(nums.length + 1).fill(0).map(() => []);
  for (const [num, f] of freq) buckets[f].push(num);
  const res = [];
  for (let f = buckets.length - 1; f >= 0 && res.length < k; f--) {
    for (const num of buckets[f]) {
      res.push(num);
      if (res.length === k) break;
    }
  }
  return res;
}
```

## 3) Combination Sum (`Medium`)
Problem: Find all combinations that sum to target (reuse elements allowed).

Why this works:
- Backtracking tries include/exclude style choices.
- Prune when candidate exceeds remaining target.

Complexity:
- Time: Exponential (depends on input/solutions)
- Space: `O(target)` recursion depth (approx)

```js
function combinationSum(candidates, target) {
  candidates.sort((a, b) => a - b);
  const res = [];
  const path = [];

  function dfs(start, remain) {
    if (remain === 0) {
      res.push([...path]);
      return;
    }
    for (let i = start; i < candidates.length; i++) {
      const val = candidates[i];
      if (val > remain) break;
      path.push(val);
      dfs(i, remain - val);
      path.pop();
    }
  }

  dfs(0, target);
  return res;
}
```

## 4) Coin Change (`Medium`)
Problem: Minimum number of coins to make amount.

Why this works:
- DP relation: `dp[a] = min(dp[a], dp[a - coin] + 1)`.

Complexity:
- Time: `O(amount * coins.length)`
- Space: `O(amount)`

```js
function coinChange(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (a >= c) dp[a] = Math.min(dp[a], dp[a - c] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}
```

## 5) Longest Increasing Subsequence (`Medium`)
Problem: Length of longest strictly increasing subsequence.

Why this works:
- Maintain `tails[i]` = minimum possible tail of LIS length `i+1`.
- Use binary search to replace position.

Complexity:
- Time: `O(n log n)`
- Space: `O(n)`

```js
function lengthOfLIS(nums) {
  const tails = [];
  for (const x of nums) {
    let l = 0;
    let r = tails.length;
    while (l < r) {
      const m = (l + r) >> 1;
      if (tails[m] < x) l = m + 1;
      else r = m;
    }
    tails[l] = x;
  }
  return tails.length;
}
```
