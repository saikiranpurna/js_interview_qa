/**
 * Trie (Prefix Tree)
 *
 * Use cases:
 * - Autocomplete
 * - Dictionary/prefix search
 *
 * Complexities:
 * - insert/search/startsWith: O(L), L = word length
 */

class TrieNode {
  constructor() {
    this.children = {};
    this.isEnd = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children[ch]) node.children[ch] = new TrieNode();
      node = node.children[ch];
    }
    node.isEnd = true;
  }

  search(word) {
    const node = this.traverse(word);
    return !!node && node.isEnd;
  }

  startsWith(prefix) {
    return !!this.traverse(prefix);
  }

  traverse(text) {
    let node = this.root;
    for (const ch of text) {
      if (!node.children[ch]) return null;
      node = node.children[ch];
    }
    return node;
  }
}

const trie = new Trie();
["cat", "car", "cart", "dog"].forEach((word) => trie.insert(word));
console.log("Search cat:", trie.search("cat")); // true
console.log("Search cap:", trie.search("cap")); // false
console.log("Starts with ca:", trie.startsWith("ca")); // true
