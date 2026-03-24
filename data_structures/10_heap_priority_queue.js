/**
 * Heap / Priority Queue (Min-Heap)
 *
 * Heap property:
 * - Parent <= children (min-heap)
 *
 * Core complexities:
 * - insert: O(log n)
 * - extractMin: O(log n)
 * - peek: O(1)
 */

class MinHeap {
  constructor() {
    this.data = [];
  }

  peek() {
    return this.data[0];
  }

  insert(value) {
    this.data.push(value);
    this.bubbleUp(this.data.length - 1);
  }

  extractMin() {
    if (this.data.length === 0) return undefined;
    if (this.data.length === 1) return this.data.pop();
    const min = this.data[0];
    this.data[0] = this.data.pop();
    this.bubbleDown(0);
    return min;
  }

  bubbleUp(index) {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (this.data[parent] <= this.data[index]) break;
      [this.data[parent], this.data[index]] = [this.data[index], this.data[parent]];
      index = parent;
    }
  }

  bubbleDown(index) {
    const n = this.data.length;
    while (true) {
      let smallest = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;
      if (left < n && this.data[left] < this.data[smallest]) smallest = left;
      if (right < n && this.data[right] < this.data[smallest]) smallest = right;
      if (smallest === index) break;
      [this.data[index], this.data[smallest]] = [this.data[smallest], this.data[index]];
      index = smallest;
    }
  }
}

const heap = new MinHeap();
[9, 3, 6, 2, 8, 1].forEach((n) => heap.insert(n));
console.log("Min:", heap.peek()); // 1
console.log("Extract:", heap.extractMin()); // 1
console.log("Extract:", heap.extractMin()); // 2
console.log("Heap array:", heap.data);
