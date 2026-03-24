function levelOrder(root){
  if(!root)return[];const out=[],q=[root];
  while(q.length){const sz=q.length,lev=[];for(let i=0;i<sz;i++){const n=q.shift();lev.push(n.val);if(n.left)q.push(n.left);if(n.right)q.push(n.right);}out.push(lev);}return out;
}
console.log(levelOrder({val:3,left:{val:9},right:{val:20,left:{val:15},right:{val:7}}}));
