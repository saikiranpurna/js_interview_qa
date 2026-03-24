class TrieNode {
  constructor() {
    this.children = {};
    this.end = false;
  }
}

// 1) Implement Trie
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
    node.end = true;
  }
  search(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children[ch]) return false;
      node = node.children[ch];
    }
    return node.end;
  }
  startsWith(prefix) {
    let node = this.root;
    for (const ch of prefix) {
      if (!node.children[ch]) return false;
      node = node.children[ch];
    }
    return true;
  }
}

// 2) Word Dictionary with '.'
class WordDictionary {
  constructor() {
    this.root = new TrieNode();
  }
  addWord(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children[ch]) node.children[ch] = new TrieNode();
      node = node.children[ch];
    }
    node.end = true;
  }
  search(word) {
    const dfs = (node, i) => {
      if (!node) return false;
      if (i === word.length) return node.end;
      const ch = word[i];
      if (ch === ".") {
        for (const key of Object.keys(node.children)) {
          if (dfs(node.children[key], i + 1)) return true;
        }
        return false;
      }
      return dfs(node.children[ch], i + 1);
    };
    return dfs(this.root, 0);
  }
}

// 3) Replace Words
function replaceWords(dictionary, sentence) {
  const trie = new Trie();
  for (const root of dictionary) trie.insert(root);
  const words = sentence.split(" ");
  const out = words.map((w) => {
    let node = trie.root;
    let prefix = "";
    for (const ch of w) {
      if (!node.children[ch]) return w;
      prefix += ch;
      node = node.children[ch];
      if (node.end) return prefix;
    }
    return w;
  });
  return out.join(" ");
}

// 4) Word Search II (simplified trie + DFS)
function findWords(board, words) {
  const root = new TrieNode();
  for (const word of words) {
    let node = root;
    for (const ch of word) {
      if (!node.children[ch]) node.children[ch] = new TrieNode();
      node = node.children[ch];
    }
    node.word = word;
  }

  const m = board.length;
  const n = board[0].length;
  const found = [];
  function dfs(r, c, node) {
    if (r < 0 || c < 0 || r >= m || c >= n) return;
    const ch = board[r][c];
    if (ch === "#" || !node.children[ch]) return;
    node = node.children[ch];
    if (node.word) {
      found.push(node.word);
      node.word = null;
    }
    board[r][c] = "#";
    dfs(r + 1, c, node);
    dfs(r - 1, c, node);
    dfs(r, c + 1, node);
    dfs(r, c - 1, node);
    board[r][c] = ch;
  }
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) dfs(i, j, root);
  return found;
}

// 5) Longest Common Prefix
function longestCommonPrefix(strs) {
  if (!strs.length) return "";
  let prefix = strs[0];
  for (let i = 1; i < strs.length; i++) {
    while (!strs[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (!prefix) return "";
    }
  }
  return prefix;
}

const trie = new Trie();
trie.insert("apple");
console.log("Trie search:", trie.search("apple"), trie.startsWith("app"));
const wd = new WordDictionary();
wd.addWord("bad");
wd.addWord("dad");
console.log("Word Dictionary:", wd.search(".ad"), wd.search("b.."));
console.log("Replace Words:", replaceWords(["cat", "bat", "rat"], "the cattle was rattled by the battery"));
console.log(
  "Word Search II:",
  findWords(
    [
      ["o", "a", "a", "n"],
      ["e", "t", "a", "e"],
      ["i", "h", "k", "r"],
      ["i", "f", "l", "v"],
    ],
    ["oath", "pea", "eat", "rain"],
  ),
);
console.log("LCP:", longestCommonPrefix(["flower", "flow", "flight"]));
