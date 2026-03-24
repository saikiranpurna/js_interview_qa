function removeNthFromEnd(head, n) {
  const d = { val: -1, next: head }; let fast = d, slow = d;
  for (let i = 0; i < n; i++) fast = fast.next;
  while (fast.next) { fast = fast.next; slow = slow.next; }
  slow.next = slow.next.next;
  return d.next;
}
function build(arr){let d={next:null},t=d;for(const x of arr){t.next={val:x,next:null};t=t.next;}return d.next;}
let h=removeNthFromEnd(build([1,2,3,4,5]),2),out=[];while(h){out.push(h.val);h=h.next;}console.log(out);
