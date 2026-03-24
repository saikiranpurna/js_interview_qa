# DSU, Segment Tree, Fenwick, Prefix (5)

1. Number of Connected Components in an Undirected Graph - `Medium`
   - Count graph components.
   - Key idea: DSU union edges, count unique parents.

2. Redundant Connection - `Medium`
   - Find edge creating a cycle.
   - Key idea: DSU; first failed union is answer.

3. Range Sum Query - Mutable - `Medium`
   - Support updates and range sums.
   - Key idea: segment tree or Fenwick tree.

4. Count of Smaller Numbers After Self - `Hard`
   - For each index, count smaller elements to right.
   - Key idea: Fenwick tree with coordinate compression.

5. Corporate Flight Bookings - `Medium`
   - Apply many range increments efficiently.
   - Key idea: difference array + prefix sum.
