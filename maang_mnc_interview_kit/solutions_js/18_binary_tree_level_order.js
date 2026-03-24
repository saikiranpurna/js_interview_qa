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

function TreeNode(val, left = null, right = null) {
  return { val, left, right };
}

const root = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)));
console.log(levelOrder(root)); // [[3],[9,20],[15,7]]
