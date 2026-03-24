function cloneGraph(node){
  if(!node)return null;const map=new Map();
  const dfs=(cur)=>{if(map.has(cur))return map.get(cur);const cp={val:cur.val,neighbors:[]};map.set(cur,cp);for(const n of cur.neighbors)cp.neighbors.push(dfs(n));return cp;};
  return dfs(node);
}
const a={val:1,neighbors:[]},b={val:2,neighbors:[]};a.neighbors=[b];b.neighbors=[a];console.log(cloneGraph(a).val);
