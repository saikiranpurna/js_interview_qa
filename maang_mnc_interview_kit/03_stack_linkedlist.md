# 03. Stack and Linked List (Top 5)

## 1) Valid Parentheses (`Easy`)
Problem: Check if brackets are balanced.

Why this works:
- Stack tracks open brackets.
- Every closing bracket must match top of stack.

Complexity:
- Time: `O(n)`
- Space: `O(n)`

```js
function isValid(s) {
  const stack = [];
  const pair = { ")": "(", "]": "[", "}": "{" };
  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") stack.push(ch);
    else if (stack.pop() !== pair[ch]) return false;
  }
  return stack.length === 0;
}
```

## 2) Daily Temperatures (`Medium`)
Problem: For each day, find days until warmer temperature.

Why this works:
- Monotonic decreasing stack stores indices.
- When current temp is warmer, resolve previous indices.

Complexity:
- Time: `O(n)`
- Space: `O(n)`

```js
function dailyTemperatures(temps) {
  const res = Array(temps.length).fill(0);
  const stack = [];
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const j = stack.pop();
      res[j] = i - j;
    }
    stack.push(i);
  }
  return res;
}
```

## 3) Reverse Linked List (`Easy`)
Problem: Reverse a singly linked list.

Why this works:
- Redirect each node's `next` pointer to previous node.

Complexity:
- Time: `O(n)`
- Space: `O(1)`

```js
function reverseList(head) {
  let prev = null;
  let cur = head;
  while (cur) {
    const nxt = cur.next;
    cur.next = prev;
    prev = cur;
    cur = nxt;
  }
  return prev;
}
```

## 4) Linked List Cycle (`Easy`)
Problem: Detect cycle in linked list.

Why this works:
- Slow pointer moves 1 step, fast pointer moves 2.
- If cycle exists, pointers eventually meet.

Complexity:
- Time: `O(n)`
- Space: `O(1)`

```js
function hasCycle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}
```

## 5) Merge Two Sorted Lists (`Easy`)
Problem: Merge two sorted linked lists.

Why this works:
- Compare heads and attach smaller node each step.

Complexity:
- Time: `O(m + n)`
- Space: `O(1)` extra

```js
function mergeTwoLists(l1, l2) {
  const dummy = { val: -1, next: null };
  let tail = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) {
      tail.next = l1;
      l1 = l1.next;
    } else {
      tail.next = l2;
      l2 = l2.next;
    }
    tail = tail.next;
  }
  tail.next = l1 || l2;
  return dummy.next;
}
```
