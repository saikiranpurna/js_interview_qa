/**
 * Doubly Linked List
 *
 * Definition:
 * - Node has value, next, and prev pointers.
 *
 * Advantages over singly list:
 * - Bidirectional traversal.
 * - O(1) delete if node reference is known.
 *
 * Core complexities:
 * - Insert/delete at head or tail: O(1) with references
 * - Search: O(n)
 */

class DNode {
  constructor(value) {
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  append(value) {
    const node = new DNode(value);
    if (!this.head) {
      this.head = this.tail = node;
      this.size++;
      return;
    }
    node.prev = this.tail;
    this.tail.next = node;
    this.tail = node;
    this.size++;
  }

  prepend(value) {
    const node = new DNode(value);
    if (!this.head) {
      this.head = this.tail = node;
      this.size++;
      return;
    }
    node.next = this.head;
    this.head.prev = node;
    this.head = node;
    this.size++;
  }

  remove(value) {
    let current = this.head;
    while (current && current.value !== value) current = current.next;
    if (!current) return false;

    if (current.prev) current.prev.next = current.next;
    else this.head = current.next;

    if (current.next) current.next.prev = current.prev;
    else this.tail = current.prev;

    this.size--;
    return true;
  }

  toArrayForward() {
    const out = [];
    let current = this.head;
    while (current) {
      out.push(current.value);
      current = current.next;
    }
    return out;
  }

  toArrayBackward() {
    const out = [];
    let current = this.tail;
    while (current) {
      out.push(current.value);
      current = current.prev;
    }
    return out;
  }
}

const dll = new DoublyLinkedList();
dll.append(1);
dll.append(2);
dll.append(3);
dll.prepend(0);
console.log("Forward:", dll.toArrayForward()); // [0,1,2,3]
console.log("Backward:", dll.toArrayBackward()); // [3,2,1,0]
dll.remove(2);
console.log("After remove 2:", dll.toArrayForward()); // [0,1,3]
