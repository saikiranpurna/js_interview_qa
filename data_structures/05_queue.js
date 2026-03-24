/**
 * Queue (FIFO: First In, First Out)
 *
 * Use cases:
 * - Task scheduling
 * - BFS
 * - Rate limiting
 *
 * Operation targets:
 * - enqueue: O(1)
 * - dequeue: O(1)
 * - front: O(1)
 *
 * Note:
 * - Using Array.shift() is O(n), so below implementation uses object + pointers.
 */

class Queue {
  constructor() {
    this.store = {};
    this.head = 0;
    this.tail = 0;
  }

  enqueue(value) {
    this.store[this.tail] = value;
    this.tail++;
  }

  dequeue() {
    if (this.isEmpty()) return undefined;
    const value = this.store[this.head];
    delete this.store[this.head];
    this.head++;
    return value;
  }

  front() {
    return this.isEmpty() ? undefined : this.store[this.head];
  }

  isEmpty() {
    return this.tail === this.head;
  }

  size() {
    return this.tail - this.head;
  }
}

const q = new Queue();
q.enqueue("A");
q.enqueue("B");
q.enqueue("C");
console.log("Front:", q.front()); // A
console.log("Dequeue:", q.dequeue()); // A
console.log("Front now:", q.front()); // B
