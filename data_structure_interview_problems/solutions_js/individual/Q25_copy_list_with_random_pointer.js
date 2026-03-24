function copyRandomList(head) {
  if (!head) return null;
  const map = new Map();
  let cur = head;
  while (cur) { map.set(cur, { val: cur.val, next: null, random: null }); cur = cur.next; }
  cur = head;
  while (cur) {
    map.get(cur).next = cur.next ? map.get(cur.next) : null;
    map.get(cur).random = cur.random ? map.get(cur.random) : null;
    cur = cur.next;
  }
  return map.get(head);
}
const p1={val:7,next:null,random:null},p2={val:13,next:null,random:null};p1.next=p2;p2.random=p1;
const cp=copyRandomList(p1);console.log(cp.val,cp.next.val,cp.next.random.val);
