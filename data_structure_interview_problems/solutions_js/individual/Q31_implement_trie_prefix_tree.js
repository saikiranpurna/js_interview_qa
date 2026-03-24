class Node{constructor(){this.c={};this.end=false;}}
class Trie{constructor(){this.r=new Node();}insert(w){let n=this.r;for(const ch of w){if(!n.c[ch])n.c[ch]=new Node();n=n.c[ch];}n.end=true;}search(w){let n=this.r;for(const ch of w){if(!n.c[ch])return false;n=n.c[ch];}return n.end;}startsWith(p){let n=this.r;for(const ch of p){if(!n.c[ch])return false;n=n.c[ch];}return true;}}
const t=new Trie();t.insert('apple');console.log(t.search('apple'),t.startsWith('app'));
