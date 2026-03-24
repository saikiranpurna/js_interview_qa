function isValid(s) {
  const st = [];
  const pair = { ")": "(", "]": "[", "}": "{" };
  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") st.push(ch);
    else if (st.pop() !== pair[ch]) return false;
  }
  return st.length === 0;
}

console.log(isValid("()[]{}")); // true
console.log(isValid("(]")); // false
