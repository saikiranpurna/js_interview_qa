function numIslands(grid){
  const m=grid.length,n=grid[0].length;let c=0;
  function dfs(r,col){if(r<0||col<0||r>=m||col>=n||grid[r][col]!=='1')return;grid[r][col]='0';dfs(r+1,col);dfs(r-1,col);dfs(r,col+1);dfs(r,col-1);}
  for(let i=0;i<m;i++)for(let j=0;j<n;j++)if(grid[i][j]==='1'){c++;dfs(i,j);}return c;
}
console.log(numIslands([['1','1','0'],['0','1','0'],['0','0','1']]));
