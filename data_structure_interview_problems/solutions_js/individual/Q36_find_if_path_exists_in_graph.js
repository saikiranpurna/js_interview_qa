function validPath(n, edges, s, d){
  const g=Array.from({length:n},()=>[]);
  for(const [u,v] of edges){g[u].push(v);g[v].push(u);}const q=[s],seen=new Set([s]);
  while(q.length){const x=q.shift();if(x===d)return true;for(const y of g[x])if(!seen.has(y)){seen.add(y);q.push(y);}}
  return false;
}
console.log(validPath(3,[[0,1],[1,2],[2,0]],0,2));
