/**
 * Deque (Double Ended Queue)
 *
 * Supports insertion/deletion from both front and rear.
 *
 * Use cases:
 * - Sliding window maximum
 * - Palindrome checks
 * - Browser history variations
 */

class Deque {
  constructor() {
    this.store = {};
    this.frontIndex = 0;
    this.backIndex = -1;
  }

  addFront(value) {
    if (this.isEmpty()) {
      this.store[0] = value;
      this.frontIndex = 0;
      this.backIndex = 0;
      return;
    }
    this.frontIndex--;
    this.store[this.frontIndex] = value;
  }

  addBack(value) {
    this.backIndex++;
    this.store[this.backIndex] = value;
  }

  removeFront() {
    if (this.isEmpty()) return undefined;
    const value = this.store[this.frontIndex];
    delete this.store[this.frontIndex];
    if (this.frontIndex === this.backIndex) {
      this.frontIndex = 0;
      this.backIndex = -1;
    } else {
      this.frontIndex++;
    }
    return value;
  }

  removeBack() {
    if (this.isEmpty()) return undefined;
    const value = this.store[this.backIndex];
    delete this.store[this.backIndex];
    if (this.frontIndex === this.backIndex) {
      this.frontIndex = 0;
      this.backIndex = -1;
    } else {
      this.backIndex--;
    }
    return value;
  }

  peekFront() {
    return this.isEmpty() ? undefined : this.store[this.frontIndex];
  }

  peekBack() {
    return this.isEmpty() ? undefined : this.store[this.backIndex];
  }

  isEmpty() {
    return this.backIndex < this.frontIndex;
  }
}

const deque = new Deque();
deque.addBack(2);
deque.addBack(3);
deque.addFront(1);
console.log("Front/Back:", deque.peekFront(), deque.peekBack()); // 1 3
console.log("removeFront:", deque.removeFront()); // 1
console.log("removeBack:", deque.removeBack()); // 3
