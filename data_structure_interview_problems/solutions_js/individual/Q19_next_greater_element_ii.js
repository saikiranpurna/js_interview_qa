function nextGreaterElements(nums) {
  const n = nums.length, res = Array(n).fill(-1), st = [];
  for (let i = 0; i < 2 * n; i++) {
    const idx = i % n;
    while (st.length && nums[idx] > nums[st[st.length - 1]]) res[st.pop()] = nums[idx];
    if (i < n) st.push(idx);
  }
  return res;
}
console.log(nextGreaterElements([1,2,1]));
