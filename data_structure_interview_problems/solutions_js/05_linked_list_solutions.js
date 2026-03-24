function ListNode(val, next = null, random = null) {
  return { val, next, random };
}

// 1) Reverse Linked List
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

// 2) Linked List Cycle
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

// 3) Merge Two Sorted Lists
function mergeTwoLists(l1, l2) {
  const dummy = ListNode(-1);
  let t = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) {
      t.next = l1;
      l1 = l1.next;
    } else {
      t.next = l2;
      l2 = l2.next;
    }
    t = t.next;
  }
  t.next = l1 || l2;
  return dummy.next;
}

// 4) Remove Nth Node From End
function removeNthFromEnd(head, n) {
  const dummy = ListNode(-1, head);
  let fast = dummy;
  let slow = dummy;
  for (let i = 0; i < n; i++) fast = fast.next;
  while (fast.next) {
    fast = fast.next;
    slow = slow.next;
  }
  slow.next = slow.next.next;
  return dummy.next;
}

// 5) Copy List with Random Pointer
function copyRandomList(head) {
  if (!head) return null;
  const map = new Map();
  let cur = head;
  while (cur) {
    map.set(cur, ListNode(cur.val));
    cur = cur.next;
  }
  cur = head;
  while (cur) {
    map.get(cur).next = cur.next ? map.get(cur.next) : null;
    map.get(cur).random = cur.random ? map.get(cur.random) : null;
    cur = cur.next;
  }
  return map.get(head);
}

function fromArray(arr) {
  const dummy = ListNode(-1);
  let t = dummy;
  for (const x of arr) {
    t.next = ListNode(x);
    t = t.next;
  }
  return dummy.next;
}
function toArray(head) {
  const out = [];
  while (head) {
    out.push(head.val);
    head = head.next;
  }
  return out;
}

const a = fromArray([1, 2, 3, 4, 5]);
console.log("Reverse List:", toArray(reverseList(a)));

const c1 = ListNode(1);
const c2 = ListNode(2);
c1.next = c2;
c2.next = c1;
console.log("Has Cycle:", hasCycle(c1));

const m1 = fromArray([1, 2, 4]);
const m2 = fromArray([1, 3, 4]);
console.log("Merge Lists:", toArray(mergeTwoLists(m1, m2)));

const r = fromArray([1, 2, 3, 4, 5]);
console.log("Remove Nth:", toArray(removeNthFromEnd(r, 2)));

const p1 = ListNode(7);
const p2 = ListNode(13);
p1.next = p2;
p2.random = p1;
const cloned = copyRandomList(p1);
console.log("Copy Random Head:", cloned.val, cloned.next.val, cloned.next.random.val);
