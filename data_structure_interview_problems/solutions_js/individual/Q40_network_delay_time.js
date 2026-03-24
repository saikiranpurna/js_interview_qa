function networkDelayTime(times,n,k){
  const g=Array.from({length:n+1},()=>[]);for(const [u,v,w] of times)g[u].push([v,w]);
  const d=Array(n+1).fill(Infinity);d[k]=0;const pq=[[0,k]];
  while(pq.length){pq.sort((a,b)=>a[0]-b[0]);const [dist,u]=pq.shift();if(dist!==d[u])continue;for(const [v,w] of g[u])if(dist+w<d[v]){d[v]=dist+w;pq.push([d[v],v]);}}
  let ans=0;for(let i=1;i<=n;i++){if(d[i]===Infinity)return -1;ans=Math.max(ans,d[i]);}return ans;
}
console.log(networkDelayTime([[2,1,1],[2,3,1],[3,4,1]],4,2));
