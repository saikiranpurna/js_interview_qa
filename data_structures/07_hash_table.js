/**
 * Hash Table
 *
 * Definition:
 * - Stores key-value pairs.
 * - Uses hash function to map key -> bucket index.
 *
 * Collision handling:
 * - This example uses separate chaining (array of key-value pairs per bucket).
 *
 * Average complexities:
 * - set/get/delete: O(1)
 * Worst case: O(n) if many collisions.
 */

class HashTable {
  constructor(size = 17) {
    this.buckets = Array.from({ length: size }, () => []);
  }

  hash(key) {
    let hashValue = 0;
    for (let i = 0; i < key.length; i++) {
      hashValue = (hashValue * 31 + key.charCodeAt(i)) % this.buckets.length;
    }
    return hashValue;
  }

  set(key, value) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    const existing = bucket.find((pair) => pair[0] === key);
    if (existing) {
      existing[1] = value;
      return;
    }
    bucket.push([key, value]);
  }

  get(key) {
    const bucket = this.buckets[this.hash(key)];
    const pair = bucket.find((item) => item[0] === key);
    return pair ? pair[1] : undefined;
  }

  delete(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    const pos = bucket.findIndex((pair) => pair[0] === key);
    if (pos === -1) return false;
    bucket.splice(pos, 1);
    return true;
  }
}

const table = new HashTable();
table.set("name", "Purna");
table.set("role", "Developer");
table.set("name", "Purna R");
console.log("name:", table.get("name"));
console.log("role:", table.get("role"));
console.log("delete role:", table.delete("role"));
console.log("role now:", table.get("role"));
