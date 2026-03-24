function maxProfit(prices) {
  let minP = Infinity, best = 0;
  for (const p of prices) {
    minP = Math.min(minP, p);
    best = Math.max(best, p - minP);
  }
  return best;
}
console.log(maxProfit([7,1,5,3,6,4]));
