function subarraySum(nums, k) {
  const freq = new Map([[0,1]]);
  let sum = 0, count = 0;
  for (const n of nums) {
    sum += n;
    count += freq.get(sum - k) || 0;
    freq.set(sum, (freq.get(sum) || 0) + 1);
  }
  return count;
}
console.log(subarraySum([1,2,3],3));
