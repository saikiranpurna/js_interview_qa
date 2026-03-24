/**
 * Singly Linked List
 *
 * Definition:
 * - Sequence of nodes.
 * - Each node stores data + pointer to next node.
 *
 * When to use:
 * - Frequent insert/delete at head or known node positions.
 * - Dynamic size where contiguous memory is not required.
 *
 * Core complexities:
 * - Insert/delete at head: O(1)
 * - Insert/delete at tail: O(n) without tail pointer
 * - Search: O(n)
 * - Access by index: O(n)
 */

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  prepend(value) {
    const node = new Node(value);
    node.next = this.head;
    this.head = node;
    this.size++;
  }

  append(value) {
    const node = new Node(value);
    if (!this.head) {
      this.head = node;
      this.size++;
      return;
    }
    let current = this.head;
    while (current.next) current = current.next;
    current.next = node;
    this.size++;
  }

  deleteByValue(value) {
    if (!this.head) return false;
    if (this.head.value === value) {
      this.head = this.head.next;
      this.size--;
      return true;
    }
    let current = this.head;
    while (current.next && current.next.value !== value) {
      current = current.next;
    }
    if (!current.next) return false;
    current.next = current.next.next;
    this.size--;
    return true;
  }

  find(value) {
    let current = this.head;
    while (current) {
      if (current.value === value) return current;
      current = current.next;
    }
    return null;
  }

  toArray() {
    const out = [];
    let current = this.head;
    while (current) {
      out.push(current.value);
      current = current.next;
    }
    return out;
  }
}

const list = new SinglyLinkedList();
list.prepend(20);
list.prepend(10);
list.append(30);
list.append(40);
console.log("List:", list.toArray()); // [10, 20, 30, 40]
console.log("Find 30:", list.find(30)?.value ?? null);
console.log("Delete 20:", list.deleteByValue(20));
console.log("After delete:", list.toArray()); // [10, 30, 40]
