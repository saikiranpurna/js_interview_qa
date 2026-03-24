/**
 * Stack (LIFO: Last In, First Out)
 *
 * Use cases:
 * - Undo/redo
 * - Expression parsing
 * - DFS
 *
 * Core operations:
 * - push: O(1)
 * - pop: O(1)
 * - peek: O(1)
 */

class Stack {
  constructor() {
    this.items = [];
  }

  push(value) {
    this.items.push(value);
  }

  pop() {
    return this.items.pop();
  }

  peek() {
    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }
}

const stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);
console.log("Top:", stack.peek()); // 30
console.log("Pop:", stack.pop()); // 30
console.log("Top now:", stack.peek()); // 20

// Interview utility: balanced parentheses
function isBalancedParentheses(str) {
  const s = [];
  const map = { ")": "(", "]": "[", "}": "{" };
  for (const ch of str) {
    if (ch === "(" || ch === "[" || ch === "{") s.push(ch);
    else if (ch === ")" || ch === "]" || ch === "}") {
      if (s.pop() !== map[ch]) return false;
    }
  }
  return s.length === 0;
}

console.log("Balanced '([]{})':", isBalancedParentheses("([]{})")); // true
console.log("Balanced '([)]':", isBalancedParentheses("([)]")); // false
