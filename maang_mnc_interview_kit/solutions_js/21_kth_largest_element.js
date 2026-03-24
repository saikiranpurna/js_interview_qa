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
    while (true) {
      let s = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < this.a.length && this.a[l] < this.a[s]) s = l;
      if (r < this.a.length && this.a[r] < this.a[s]) s = r;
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

console.log(findKthLargest([3, 2, 1, 5, 6, 4], 2)); // 5
