// 1) Valid Anagram
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const map = new Map();
  for (const ch of s) map.set(ch, (map.get(ch) || 0) + 1);
  for (const ch of t) {
    if (!map.has(ch)) return false;
    const next = map.get(ch) - 1;
    if (next === 0) map.delete(ch);
    else map.set(ch, next);
  }
  return map.size === 0;
}

// 2) Contains Duplicate
function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}

// 3) Group Anagrams
function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const key = s.split("").sort().join("");
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }
  return [...map.values()];
}

// 4) Longest Consecutive Sequence
function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;
  for (const x of set) {
    if (set.has(x - 1)) continue;
    let cur = x;
    let len = 1;
    while (set.has(cur + 1)) {
      cur++;
      len++;
    }
    best = Math.max(best, len);
  }
  return best;
}

// 5) Subarray Sum Equals K
function subarraySum(nums, k) {
  const freq = new Map([[0, 1]]);
  let sum = 0;
  let count = 0;
  for (const n of nums) {
    sum += n;
    count += freq.get(sum - k) || 0;
    freq.set(sum, (freq.get(sum) || 0) + 1);
  }
  return count;
}

console.log("Valid Anagram:", isAnagram("anagram", "nagaram"));
console.log("Contains Duplicate:", containsDuplicate([1, 2, 3, 1]));
console.log("Group Anagrams:", groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
console.log("Longest Consecutive:", longestConsecutive([100, 4, 200, 1, 3, 2]));
console.log("Subarray Sum Equals K:", subarraySum([1, 2, 3], 3));
