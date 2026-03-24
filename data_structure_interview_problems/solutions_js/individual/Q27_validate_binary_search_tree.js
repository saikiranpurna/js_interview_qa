function isValidBST(root){
  function dfs(n,lo,hi){if(!n)return true; if(!(lo<n.val&&n.val<hi))return false; return dfs(n.left,lo,n.val)&&dfs(n.right,n.val,hi);}
  return dfs(root,-Infinity,Infinity);
}
console.log(isValidBST({val:2,left:{val:1},right:{val:3}}));
