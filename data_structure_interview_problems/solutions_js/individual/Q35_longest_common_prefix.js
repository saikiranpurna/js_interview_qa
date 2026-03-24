function longestCommonPrefix(strs){
  if(!strs.length)return'';let p=strs[0];
  for(let i=1;i<strs.length;i++)while(!strs[i].startsWith(p)){p=p.slice(0,-1);if(!p)return'';}
  return p;
}
console.log(longestCommonPrefix(['flower','flow','flight']));
