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

function node(val, next = null) {
  return { val, next };
}

function fromArray(arr) {
  let dummy = node(-1);
  let t = dummy;
  for (const x of arr) {
    t.next = node(x);
    t = t.next;
  }
  return dummy.next;
}

function toArray(h) {
  const out = [];
  while (h) {
    out.push(h.val);
    h = h.next;
  }
  return out;
}

const a = fromArray([1, 2, 4]);
const b = fromArray([1, 3, 4]);
console.log(toArray(mergeTwoLists(a, b))); // [1,1,2,3,4,4]
