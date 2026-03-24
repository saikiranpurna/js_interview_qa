class MyQueue {
  constructor() { this.in = []; this.out = []; }
  push(x) { this.in.push(x); }
  shift() { if (!this.out.length) while (this.in.length) this.out.push(this.in.pop()); }
  pop() { this.shift(); return this.out.pop(); }
  peek() { this.shift(); return this.out[this.out.length - 1]; }
  empty() { return this.in.length === 0 && this.out.length === 0; }
}
const q = new MyQueue(); q.push(1); q.push(2); console.log(q.peek(), q.pop(), q.empty());
