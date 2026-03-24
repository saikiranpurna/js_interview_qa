# 01. Arrays and Hashing (Top 5)

## 1) Two Sum (`Easy`)
Problem: Return indices of two numbers adding to target.

Why this works:
- For each number `x`, the needed value is `target - x`.
- If needed value already exists in map, solution found.

Complexity:
- Time: `O(n)`
- Space: `O(n)`

```js
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (map.has(need)) return [map.get(need), i];
    map.set(nums[i], i);
  }
  return [];
}
```

## 2) Best Time to Buy and Sell Stock (`Easy`)
Problem: One buy + one sell, maximize profit.

Why this works:
- Track minimum price so far.
- Profit today is `price - minPrice`.

Complexity:
- Time: `O(n)`
- Space: `O(1)`

```js
function maxProfit(prices) {
  let minPrice = Infinity;
  let best = 0;
  for (const p of prices) {
    minPrice = Math.min(minPrice, p);
    best = Math.max(best, p - minPrice);
  }
  return best;
}
```

## 3) Product of Array Except Self (`Medium`)
Problem: Return array where output[i] = product of all nums except nums[i], without division.

Why this works:
- Build prefix products (left side).
- Multiply with suffix products (right side).

Complexity:
- Time: `O(n)`
- Space: `O(1)` extra (excluding output)

```js
function productExceptSelf(nums) {
  const res = Array(nums.length).fill(1);
  let prefix = 1;
  for (let i = 0; i < nums.length; i++) {
    res[i] = prefix;
    prefix *= nums[i];
  }
  let suffix = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    res[i] *= suffix;
    suffix *= nums[i];
  }
  return res;
}
```

## 4) Longest Consecutive Sequence (`Medium`)
Problem: Find longest consecutive numbers sequence.

Why this works:
- Put all numbers in set.
- Start expanding only if `num - 1` not in set (sequence start).

Complexity:
- Time: `O(n)` average
- Space: `O(n)`

```js
function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;
  for (const x of set) {
    if (set.has(x - 1)) continue;
    let len = 1;
    let cur = x;
    while (set.has(cur + 1)) {
      cur++;
      len++;
    }
    best = Math.max(best, len);
  }
  return best;
}
```

## 5) Subarray Sum Equals K (`Medium`)
Problem: Count subarrays with sum = k.

Why this works:
- If `prefix[j] - prefix[i] = k`, then `prefix[i] = prefix[j] - k`.
- Track frequency of previous prefix sums.

Complexity:
- Time: `O(n)`
- Space: `O(n)`

```js
function subarraySum(nums, k) {
  const freq = new Map();
  freq.set(0, 1);
  let sum = 0;
  let count = 0;
  for (const n of nums) {
    sum += n;
    count += freq.get(sum - k) || 0;
    freq.set(sum, (freq.get(sum) || 0) + 1);
  }
  return count;
}
```
