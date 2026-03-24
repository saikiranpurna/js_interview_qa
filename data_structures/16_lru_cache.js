/**
 * LRU Cache (Least Recently Used)
 *
 * Design:
 * - Hash map for O(1) key lookup
 * - Doubly linked list for O(1) add/remove/move
 *
 * Operations:
 * - get(key): O(1)
 * - put(key, value): O(1)
 *
 * Eviction:
 * - When capacity is full, remove least recently used node (tail.prev).
 */

class LRUNode {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
    this.head = new LRUNode(-1, -1); // dummy head
    this.tail = new LRUNode(-1, -1); // dummy tail
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  get(key) {
    if (!this.map.has(key)) return -1;
    const node = this.map.get(key);
    this.remove(node);
    this.insertAfterHead(node);
    return node.value;
  }

  put(key, value) {
    if (this.map.has(key)) {
      const existing = this.map.get(key);
      existing.value = value;
      this.remove(existing);
      this.insertAfterHead(existing);
      return;
    }

    if (this.map.size === this.capacity) {
      const lru = this.tail.prev;
      this.remove(lru);
      this.map.delete(lru.key);
    }

    const node = new LRUNode(key, value);
    this.insertAfterHead(node);
    this.map.set(key, node);
  }

  remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  insertAfterHead(node) {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
  }
}

const cache = new LRUCache(2);
cache.put(1, 100);
cache.put(2, 200);
console.log(cache.get(1)); // 100 (1 becomes most recent)
cache.put(3, 300); // evicts key 2
console.log(cache.get(2)); // -1
cache.put(4, 400); // evicts key 1
console.log(cache.get(1)); // -1
console.log(cache.get(3)); // 300
console.log(cache.get(4)); // 400
