# Data Structure Design Questions (5)

1. Min Stack - `Medium`
   - Stack supporting getMin in O(1).
   - Key idea: stack with auxiliary min tracking.

2. LRU Cache - `Medium`
   - O(1) get and put with eviction by recency.
   - Key idea: hashmap + doubly linked list.

3. Insert Delete GetRandom O(1) - `Medium`
   - RandomizedSet operations in average O(1).
   - Key idea: array + hashmap(value->index).

4. Design Twitter - `Medium`
   - Post tweet, follow/unfollow, news feed.
   - Key idea: hash maps + heap merge of recent tweets.

5. All O`one Data Structure - `Hard`
   - inc/dec/getMinKey/getMaxKey in O(1).
   - Key idea: doubly linked bucket list + maps.
