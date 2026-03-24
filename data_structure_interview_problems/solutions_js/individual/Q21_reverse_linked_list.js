function reverseList(head) {
  let prev = null, cur = head;
  while (cur) { const nxt = cur.next; cur.next = prev; prev = cur; cur = nxt; }
  return prev;
}
function node(v, n = null) { return { val: v, next: n }; }
const h = node(1, node(2, node(3)));
let r = reverseList(h), out = [];
while (r) { out.push(r.val); r = r.next; }
console.log(out);
