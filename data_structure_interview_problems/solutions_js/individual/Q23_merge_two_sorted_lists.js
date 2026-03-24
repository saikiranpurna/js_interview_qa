function mergeTwoLists(l1, l2) {
  const d = { val: -1, next: null }; let t = d;
  while (l1 && l2) {
    if (l1.val <= l2.val) { t.next = l1; l1 = l1.next; }
    else { t.next = l2; l2 = l2.next; }
    t = t.next;
  }
  t.next = l1 || l2;
  return d.next;
}
function build(arr){let d={next:null},t=d;for(const x of arr){t.next={val:x,next:null};t=t.next;}return d.next;}
let m=mergeTwoLists(build([1,2,4]),build([1,3,4])),o=[];while(m){o.push(m.val);m=m.next;}console.log(o);
