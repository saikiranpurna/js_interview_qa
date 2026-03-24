class Twitter{constructor(){this.time=0;this.tweets=new Map();this.f=new Map();}ens(u){if(!this.tweets.has(u))this.tweets.set(u,[]);if(!this.f.has(u))this.f.set(u,new Set([u]));}
postTweet(u,t){this.ens(u);this.tweets.get(u).push([this.time++,t]);}
follow(a,b){this.ens(a);this.ens(b);this.f.get(a).add(b);}unfollow(a,b){if(a!==b)this.f.get(a)?.delete(b);}getNewsFeed(u){this.ens(u);const all=[];for(const x of this.f.get(u)){const arr=this.tweets.get(x)||[];for(let i=arr.length-1;i>=Math.max(0,arr.length-10);i--)all.push(arr[i]);}all.sort((x,y)=>y[0]-x[0]);return all.slice(0,10).map(x=>x[1]);}}
const tw=new Twitter();tw.postTweet(1,5);console.log(tw.getNewsFeed(1));
