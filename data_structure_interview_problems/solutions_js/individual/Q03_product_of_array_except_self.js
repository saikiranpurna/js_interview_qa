function productExceptSelf(nums) {
  const res = Array(nums.length).fill(1);
  let p = 1;
  for (let i = 0; i < nums.length; i++) { res[i] = p; p *= nums[i]; }
  let s = 1;
  for (let i = nums.length - 1; i >= 0; i--) { res[i] *= s; s *= nums[i]; }
  return res;
}
console.log(productExceptSelf([1,2,3,4]));
