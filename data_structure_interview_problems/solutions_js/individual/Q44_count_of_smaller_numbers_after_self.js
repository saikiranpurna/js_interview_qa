function countSmaller(nums){
  const sorted=[...new Set(nums)].sort((a,b)=>a-b),rank=new Map(sorted.map((v,i)=>[v,i+1]));
  const bit=Array(sorted.length+2).fill(0);
  const add=(i)=>{while(i<bit.length){bit[i]++;i+=i&-i;}};
  const sum=(i)=>{let s=0;while(i>0){s+=bit[i];i-=i&-i;}return s;};
  const out=Array(nums.length);
  for(let i=nums.length-1;i>=0;i--){const r=rank.get(nums[i]);out[i]=sum(r-1);add(r);}return out;
}
console.log(countSmaller([5,2,6,1]));
