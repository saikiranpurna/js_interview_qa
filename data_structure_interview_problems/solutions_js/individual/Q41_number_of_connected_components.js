class DSU{constructor(n){this.p=Array.from({length:n},(_,i)=>i);this.r=Array(n).fill(0);this.count=n;}find(x){if(this.p[x]!==x)this.p[x]=this.find(this.p[x]);return this.p[x];}union(a,b){let ra=this.find(a),rb=this.find(b);if(ra===rb)return false;if(this.r[ra]<this.r[rb])[ra,rb]=[rb,ra];this.p[rb]=ra;if(this.r[ra]===this.r[rb])this.r[ra]++;this.count--;return true;}}
function countComponents(n,edges){const d=new DSU(n);for(const [u,v] of edges)d.union(u,v);return d.count;}
console.log(countComponents(5,[[0,1],[1,2],[3,4]]));
