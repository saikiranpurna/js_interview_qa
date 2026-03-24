function threeSum(nums) {
  nums.sort((a,b)=>a-b);
  const out = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i-1]) continue;
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const s = nums[i] + nums[l] + nums[r];
      if (s === 0) {
        out.push([nums[i], nums[l], nums[r]]);
        l++; r--;
        while (l < r && nums[l] === nums[l-1]) l++;
        while (l < r && nums[r] === nums[r+1]) r--;
      } else if (s < 0) l++; else r--;
    }
  }
  return out;
}
console.log(threeSum([-1,0,1,2,-1,-4]));
