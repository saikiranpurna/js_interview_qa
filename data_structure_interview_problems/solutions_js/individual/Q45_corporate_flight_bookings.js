function corpFlightBookings(bookings,n){
  const diff=Array(n+1).fill(0);
  for(const [l,r,s] of bookings){diff[l-1]+=s;if(r<n)diff[r]-=s;}
  const out=Array(n).fill(0);out[0]=diff[0];for(let i=1;i<n;i++)out[i]=out[i-1]+diff[i];return out;
}
console.log(corpFlightBookings([[1,2,10],[2,3,20],[2,5,25]],5));
