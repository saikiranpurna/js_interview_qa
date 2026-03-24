function findWords(board, words){
  const root={};
  for(const w of words){let n=root;for(const ch of w){n[ch]=n[ch]||{};n=n[ch];}n.word=w;}
  const m=board.length,n=board[0].length,out=[];
  function dfs(r,c,node){if(r<0||c<0||r>=m||c>=n)return;const ch=board[r][c];if(ch==='#'||!node[ch])return;node=node[ch];if(node.word){out.push(node.word);node.word=null;}board[r][c]='#';dfs(r+1,c,node);dfs(r-1,c,node);dfs(r,c+1,node);dfs(r,c-1,node);board[r][c]=ch;}
  for(let i=0;i<m;i++)for(let j=0;j<n;j++)dfs(i,j,root);
  return out;
}
console.log(findWords([['o','a','a','n'],['e','t','a','e'],['i','h','k','r'],['i','f','l','v']],['oath','pea','eat','rain']));
