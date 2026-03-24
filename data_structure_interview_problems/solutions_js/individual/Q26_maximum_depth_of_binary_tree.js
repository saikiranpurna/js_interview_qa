function maxDepth(root){if(!root)return 0;return 1+Math.max(maxDepth(root.left),maxDepth(root.right));}
const t={val:3,left:{val:9},right:{val:20,left:{val:15},right:{val:7}}};
console.log(maxDepth(t));
