// 1) Valid Parentheses
function isValid(s) {
  const st = [];
  const pair = { ")": "(", "]": "[", "}": "{" };
  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") st.push(ch);
    else if (st.pop() !== pair[ch]) return false;
  }
  return st.length === 0;
}

// 2) Implement Queue using Stacks
class MyQueue {
  constructor() {
    this.input = [];
    this.output = [];
  }
  push(x) {
    this.input.push(x);
  }
  shiftStacks() {
    if (this.output.length === 0) {
      while (this.input.length) this.output.push(this.input.pop());
    }
  }
  pop() {
    this.shiftStacks();
    return this.output.pop();
  }
  peek() {
    this.shiftStacks();
    return this.output[this.output.length - 1];
  }
  empty() {
    return this.input.length === 0 && this.output.length === 0;
  }
}

// 3) Daily Temperatures
function dailyTemperatures(temps) {
  const res = Array(temps.length).fill(0);
  const st = [];
  for (let i = 0; i < temps.length; i++) {
    while (st.length && temps[i] > temps[st[st.length - 1]]) {
      const j = st.pop();
      res[j] = i - j;
    }
    st.push(i);
  }
  return res;
}

// 4) Next Greater Element II
function nextGreaterElements(nums) {
  const n = nums.length;
  const res = Array(n).fill(-1);
  const st = [];
  for (let i = 0; i < 2 * n; i++) {
    const idx = i % n;
    while (st.length && nums[idx] > nums[st[st.length - 1]]) {
      res[st.pop()] = nums[idx];
    }
    if (i < n) st.push(idx);
  }
  return res;
}

// 5) Sliding Window Maximum
function maxSlidingWindow(nums, k) {
  const dq = [];
  const out = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length && dq[0] <= i - k) dq.shift();
    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) out.push(nums[dq[0]]);
  }
  return out;
}

const q = new MyQueue();
q.push(1);
q.push(2);
console.log("Valid Parentheses:", isValid("()[]{}"));
console.log("Queue peek/pop:", q.peek(), q.pop(), q.empty());
console.log("Daily Temperatures:", dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]));
console.log("Next Greater II:", nextGreaterElements([1, 2, 1]));
console.log("Sliding Window Max:", maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3));
