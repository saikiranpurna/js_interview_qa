// 1) Min Stack
class MinStack {
  constructor() {
    this.st = [];
    this.minSt = [];
  }
  push(val) {
    this.st.push(val);
    if (!this.minSt.length || val <= this.minSt[this.minSt.length - 1]) this.minSt.push(val);
  }
  pop() {
    const v = this.st.pop();
    if (v === this.minSt[this.minSt.length - 1]) this.minSt.pop();
    return v;
  }
  top() {
    return this.st[this.st.length - 1];
  }
  getMin() {
    return this.minSt[this.minSt.length - 1];
  }
}

// 2) LRU Cache
class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}
class LRUCache {
  constructor(capacity) {
    this.cap = capacity;
    this.map = new Map();
    this.head = new Node(-1, -1);
    this.tail = new Node(-1, -1);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }
  remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }
  insertFront(node) {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
  }
  get(key) {
    if (!this.map.has(key)) return -1;
    const node = this.map.get(key);
    this.remove(node);
    this.insertFront(node);
    return node.value;
  }
  put(key, value) {
    if (this.map.has(key)) {
      const node = this.map.get(key);
      node.value = value;
      this.remove(node);
      this.insertFront(node);
      return;
    }
    if (this.map.size === this.cap) {
      const lru = this.tail.prev;
      this.remove(lru);
      this.map.delete(lru.key);
    }
    const node = new Node(key, value);
    this.insertFront(node);
    this.map.set(key, node);
  }
}

// 3) Insert Delete GetRandom O(1)
class RandomizedSet {
  constructor() {
    this.arr = [];
    this.pos = new Map();
  }
  insert(val) {
    if (this.pos.has(val)) return false;
    this.pos.set(val, this.arr.length);
    this.arr.push(val);
    return true;
  }
  remove(val) {
    if (!this.pos.has(val)) return false;
    const i = this.pos.get(val);
    const last = this.arr[this.arr.length - 1];
    this.arr[i] = last;
    this.pos.set(last, i);
    this.arr.pop();
    this.pos.delete(val);
    return true;
  }
  getRandom() {
    return this.arr[Math.floor(Math.random() * this.arr.length)];
  }
}

// 4) Design Twitter (simplified)
class Twitter {
  constructor() {
    this.time = 0;
    this.tweets = new Map();
    this.following = new Map();
  }
  ensureUser(u) {
    if (!this.tweets.has(u)) this.tweets.set(u, []);
    if (!this.following.has(u)) this.following.set(u, new Set());
    this.following.get(u).add(u);
  }
  postTweet(userId, tweetId) {
    this.ensureUser(userId);
    this.tweets.get(userId).push([this.time++, tweetId]);
  }
  follow(followerId, followeeId) {
    this.ensureUser(followerId);
    this.ensureUser(followeeId);
    this.following.get(followerId).add(followeeId);
  }
  unfollow(followerId, followeeId) {
    if (followerId === followeeId) return;
    this.following.get(followerId)?.delete(followeeId);
  }
  getNewsFeed(userId) {
    this.ensureUser(userId);
    const feed = [];
    for (const u of this.following.get(userId)) {
      const t = this.tweets.get(u) || [];
      for (let i = t.length - 1; i >= Math.max(0, t.length - 10); i--) feed.push(t[i]);
    }
    feed.sort((a, b) => b[0] - a[0]);
    return feed.slice(0, 10).map((x) => x[1]);
  }
}

// 5) All O`one Data Structure (simplified functional behavior)
class AllOne {
  constructor() {
    this.map = new Map();
  }
  inc(key) {
    this.map.set(key, (this.map.get(key) || 0) + 1);
  }
  dec(key) {
    if (!this.map.has(key)) return;
    const v = this.map.get(key) - 1;
    if (v === 0) this.map.delete(key);
    else this.map.set(key, v);
  }
  getMaxKey() {
    let best = "";
    let mx = -Infinity;
    for (const [k, v] of this.map) {
      if (v > mx) {
        mx = v;
        best = k;
      }
    }
    return best;
  }
  getMinKey() {
    let best = "";
    let mn = Infinity;
    for (const [k, v] of this.map) {
      if (v < mn) {
        mn = v;
        best = k;
      }
    }
    return best;
  }
}

const ms = new MinStack();
ms.push(-2);
ms.push(0);
ms.push(-3);
console.log("MinStack getMin:", ms.getMin());
ms.pop();
console.log("MinStack top/min:", ms.top(), ms.getMin());

const lru = new LRUCache(2);
lru.put(1, 1);
lru.put(2, 2);
console.log("LRU get(1):", lru.get(1));
lru.put(3, 3);
console.log("LRU get(2):", lru.get(2));

const rs = new RandomizedSet();
console.log("RandomizedSet:", rs.insert(1), rs.remove(2), rs.insert(2), rs.remove(1));

const tw = new Twitter();
tw.postTweet(1, 5);
console.log("Twitter Feed:", tw.getNewsFeed(1));

const ao = new AllOne();
ao.inc("hello");
ao.inc("hello");
ao.inc("leet");
console.log("AllOne max/min:", ao.getMaxKey(), ao.getMinKey());
