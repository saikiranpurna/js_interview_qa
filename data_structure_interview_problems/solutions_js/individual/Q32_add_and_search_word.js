class N{constructor(){this.c={};this.e=false;}}
class WordDictionary{constructor(){this.r=new N();}addWord(w){let n=this.r;for(const ch of w){if(!n.c[ch])n.c[ch]=new N();n=n.c[ch];}n.e=true;}search(w){const dfs=(n,i)=>{if(!n)return false;if(i===w.length)return n.e;const ch=w[i];if(ch==='.')return Object.values(n.c).some(x=>dfs(x,i+1));return dfs(n.c[ch],i+1);};return dfs(this.r,0);}}
const wd=new WordDictionary();wd.addWord('bad');wd.addWord('dad');console.log(wd.search('.ad'),wd.search('b..'));
