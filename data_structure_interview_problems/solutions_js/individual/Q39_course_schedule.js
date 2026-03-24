function canFinish(numCourses, prerequisites){
  const g=Array.from({length:numCourses},()=>[]),ind=Array(numCourses).fill(0);
  for(const [a,b] of prerequisites){g[b].push(a);ind[a]++;}
  const q=[];for(let i=0;i<numCourses;i++)if(ind[i]===0)q.push(i);
  let done=0;while(q.length){const c=q.shift();done++;for(const n of g[c])if(--ind[n]===0)q.push(n);}return done===numCourses;
}
console.log(canFinish(2,[[1,0]]),canFinish(2,[[1,0],[0,1]]));
