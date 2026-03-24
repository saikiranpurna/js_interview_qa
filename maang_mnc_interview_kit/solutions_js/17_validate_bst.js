function isValidBST(root) {
  function dfs(node, low, high) {
    if (!node) return true;
    if (!(low < node.val && node.val < high)) return false;
    return dfs(node.left, low, node.val) && dfs(node.right, node.val, high);
  }
  return dfs(root, -Infinity, Infinity);
}

function TreeNode(val, left = null, right = null) {
  return { val, left, right };
}

const valid = TreeNode(2, TreeNode(1), TreeNode(3));
const invalid = TreeNode(5, TreeNode(1), TreeNode(4, TreeNode(3), TreeNode(6)));
console.log(isValidBST(valid)); // true
console.log(isValidBST(invalid)); // false
