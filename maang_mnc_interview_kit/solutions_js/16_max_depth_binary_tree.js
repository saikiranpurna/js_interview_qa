function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

function TreeNode(val, left = null, right = null) {
  return { val, left, right };
}

const root = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)));
console.log(maxDepth(root)); // 3
