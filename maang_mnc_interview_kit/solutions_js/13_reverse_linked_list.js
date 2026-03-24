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

function ListNode(val, next = null) {
  return { val, next };
}

function fromArray(arr) {
  const dummy = ListNode(-1);
  let tail = dummy;
  for (const x of arr) {
    tail.next = ListNode(x);
    tail = tail.next;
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

const head = fromArray([1, 2, 3, 4, 5]);
console.log(toArray(reverseList(head))); // [5,4,3,2,1]
