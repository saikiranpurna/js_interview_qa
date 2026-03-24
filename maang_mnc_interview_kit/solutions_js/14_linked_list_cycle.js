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

function ListNode(val) {
  return { val, next: null };
}

const a = ListNode(3);
const b = ListNode(2);
const c = ListNode(0);
const d = ListNode(-4);
a.next = b;
b.next = c;
c.next = d;
d.next = b; // cycle

console.log(hasCycle(a)); // true
