# 02. Two Pointers and Sliding Window (Top 5)

## 1) Valid Palindrome (`Easy`)
Problem: Ignore non-alphanumeric and case, check palindrome.

Why this works:
- Two pointers compare valid chars from both ends.

Complexity:
- Time: `O(n)`
- Space: `O(1)`

```js
function isPalindrome(s) {
  let l = 0;
  let r = s.length - 1;
  const isAlnum = (c) => /[a-z0-9]/i.test(c);
  while (l < r) {
    while (l < r && !isAlnum(s[l])) l++;
    while (l < r && !isAlnum(s[r])) r--;
    if (s[l].toLowerCase() !== s[r].toLowerCase()) return false;
    l++;
    r--;
  }
  return true;
}
```

## 2) 3Sum (`Medium`)
Problem: Find all unique triplets summing to zero.

Why this works:
- Sort array.
- Fix one number and solve 2Sum with two pointers.

Complexity:
- Time: `O(n^2)`
- Space: `O(1)` extra (excluding output)

```js
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const ans = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let l = i + 1;
    let r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum === 0) {
        ans.push([nums[i], nums[l], nums[r]]);
        l++;
        r--;
        while (l < r && nums[l] === nums[l - 1]) l++;
        while (l < r && nums[r] === nums[r + 1]) r--;
      } else if (sum < 0) l++;
      else r--;
    }
  }
  return ans;
}
```

## 3) Container With Most Water (`Medium`)
Problem: Max water between two lines.

Why this works:
- Area depends on smaller height.
- Move pointer at smaller height to try larger minimum height.

Complexity:
- Time: `O(n)`
- Space: `O(1)`

```js
function maxArea(height) {
  let l = 0;
  let r = height.length - 1;
  let best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(height[l], height[r]) * (r - l));
    if (height[l] < height[r]) l++;
    else r--;
  }
  return best;
}
```

## 4) Longest Substring Without Repeating Characters (`Medium`)
Problem: Longest substring with unique chars.

Why this works:
- Sliding window with last seen index.
- Jump left boundary when duplicate found in current window.

Complexity:
- Time: `O(n)`
- Space: `O(k)` where k is charset size

```js
function lengthOfLongestSubstring(s) {
  const last = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (last.has(ch) && last.get(ch) >= left) left = last.get(ch) + 1;
    last.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```

## 5) Minimum Window Substring (`Hard`)
Problem: Smallest substring of `s` containing all chars of `t`.

Why this works:
- Expand window until all required chars matched.
- Shrink from left while valid, and track minimum length.

Complexity:
- Time: `O(|s| + |t|)`
- Space: `O(k)`

```js
function minWindow(s, t) {
  if (!t || !s) return "";
  const need = new Map();
  for (const ch of t) need.set(ch, (need.get(ch) || 0) + 1);
  let missing = t.length;
  let left = 0;
  let bestLen = Infinity;
  let bestStart = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (need.has(ch)) {
      if (need.get(ch) > 0) missing--;
      need.set(ch, need.get(ch) - 1);
    }
    while (missing === 0) {
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestStart = left;
      }
      const leftCh = s[left];
      if (need.has(leftCh)) {
        need.set(leftCh, need.get(leftCh) + 1);
        if (need.get(leftCh) > 0) missing++;
      }
      left++;
    }
  }
  return bestLen === Infinity ? "" : s.slice(bestStart, bestStart + bestLen);
}
```
