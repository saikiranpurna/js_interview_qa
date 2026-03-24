function trap(height) {
  let l = 0, r = height.length - 1, lm = 0, rm = 0, w = 0;
  while (l < r) {
    if (height[l] < height[r]) { lm = Math.max(lm, height[l]); w += lm - height[l++]; }
    else { rm = Math.max(rm, height[r]); w += rm - height[r--]; }
  }
  return w;
}
console.log(trap([0,1,0,2,1,0,1,3,2,1,2,1]));
