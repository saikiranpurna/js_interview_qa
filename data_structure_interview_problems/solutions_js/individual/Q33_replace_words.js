class Node{constructor(){this.c={};this.e=false;}}
function replaceWords(dict, sentence){
  const r=new Node();
  for(const w of dict){let n=r;for(const ch of w){if(!n.c[ch])n.c[ch]=new Node();n=n.c[ch];}n.e=true;}
  return sentence.split(' ').map(w=>{let n=r,p='';for(const ch of w){if(!n.c[ch])return w;p+=ch;n=n.c[ch];if(n.e)return p;}return w;}).join(' ');
}
console.log(replaceWords(['cat','bat','rat'],'the cattle was rattled by the battery'));
