function TreeNode(val, left = null, right = null) {
  return { val, left, right };
}

// 1) Maximum Depth of Binary Tree
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

// 2) Validate BST
function isValidBST(root) {
  function dfs(node, low, high) {
    if (!node) return true;
    if (!(low < node.val && node.val < high)) return false;
    return dfs(node.left, low, node.val) && dfs(node.right, node.val, high);
  }
  return dfs(root, -Infinity, Infinity);
}

// 3) Lowest Common Ancestor of BST
function lowestCommonAncestor(root, p, q) {
  let cur = root;
  while (cur) {
    if (p.val < cur.val && q.val < cur.val) cur = cur.left;
    else if (p.val > cur.val && q.val > cur.val) cur = cur.right;
    else return cur;
  }
  return null;
}

// 4) Binary Tree Level Order Traversal
function levelOrder(root) {
  if (!root) return [];
  const out = [];
  const q = [root];
  while (q.length) {
    const size = q.length;
    const level = [];
    for (let i = 0; i < size; i++) {
      const node = q.shift();
      level.push(node.val);
      if (node.left) q.push(node.left);
      if (node.right) q.push(node.right);
    }
    out.push(level);
  }
  return out;
}

// 5) Kth Largest Element in an Array (min-heap)
class MinHeap {
  constructor() {
    this.a = [];
  }
  push(x) {
    this.a.push(x);
    this.up(this.a.length - 1);
  }
  pop() {
    if (this.a.length === 1) return this.a.pop();
    const top = this.a[0];
    this.a[0] = this.a.pop();
    this.down(0);
    return top;
  }
  size() {
    return this.a.length;
  }
  top() {
    return this.a[0];
  }
  up(i) {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.a[p] <= this.a[i]) break;
      [this.a[p], this.a[i]] = [this.a[i], this.a[p]];
      i = p;
    }
  }
  down(i) {
    while (true) {
      let s = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < this.a.length && this.a[l] < this.a[s]) s = l;
      if (r < this.a.length && this.a[r] < this.a[s]) s = r;
      if (s === i) break;
      [this.a[i], this.a[s]] = [this.a[s], this.a[i]];
      i = s;
    }
  }
}
function findKthLargest(nums, k) {
  const h = new MinHeap();
  for (const x of nums) {
    h.push(x);
    if (h.size() > k) h.pop();
  }
  return h.top();
}

const tree = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)));
console.log("Max Depth:", maxDepth(tree));
console.log("Level Order:", levelOrder(tree));
const bst = TreeNode(6, TreeNode(2, TreeNode(0), TreeNode(4)), TreeNode(8, TreeNode(7), TreeNode(9)));
console.log("Valid BST:", isValidBST(bst));
console.log("LCA BST:", lowestCommonAncestor(bst, { val: 2 }, { val: 8 }).val);
console.log("Kth Largest:", findKthLargest([3, 2, 1, 5, 6, 4], 2));
