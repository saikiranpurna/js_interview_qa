class NumArray{
  constructor(nums){this.n=nums.length;this.arr=[...nums];this.bit=Array(this.n+1).fill(0);for(let i=0;i<this.n;i++)this.add(i+1,nums[i]);}
  add(i,d){while(i<=this.n){this.bit[i]+=d;i+=i&-i;}}
  pre(i){let s=0;while(i>0){s+=this.bit[i];i-=i&-i;}return s;}
  update(i,v){const d=v-this.arr[i];this.arr[i]=v;this.add(i+1,d);}
  sumRange(l,r){return this.pre(r+1)-this.pre(l);}
}
const na=new NumArray([1,3,5]);console.log(na.sumRange(0,2));na.update(1,2);console.log(na.sumRange(0,2));
