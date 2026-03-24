function lowestCommonAncestor(root,p,q){
  let cur=root;
  while(cur){
    if(p.val<cur.val&&q.val<cur.val)cur=cur.left;
    else if(p.val>cur.val&&q.val>cur.val)cur=cur.right;
    else return cur;
  }
  return null;
}
const bst={val:6,left:{val:2,left:{val:0},right:{val:4}},right:{val:8,left:{val:7},right:{val:9}}};
console.log(lowestCommonAncestor(bst,{val:2},{val:8}).val);
