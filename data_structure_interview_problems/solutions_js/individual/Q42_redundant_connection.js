class DSU{constructor(n){this.p=Array.from({length:n},(_,i)=>i);}find(x){if(this.p[x]!==x)this.p[x]=this.find(this.p[x]);return this.p[x];}union(a,b){const ra=this.find(a),rb=this.find(b);if(ra===rb)return false;this.p[rb]=ra;return true;}}
function findRedundantConnection(edges){const d=new DSU(edges.length+1);for(const [u,v] of edges)if(!d.union(u,v))return[u,v];return[];}
console.log(findRedundantConnection([[1,2],[1,3],[2,3]]));
