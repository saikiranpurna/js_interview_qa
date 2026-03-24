function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const m = new Map();
  for (const ch of s) m.set(ch, (m.get(ch) || 0) + 1);
  for (const ch of t) {
    if (!m.has(ch)) return false;
    const v = m.get(ch) - 1;
    if (v === 0) m.delete(ch); else m.set(ch, v);
  }
  return m.size === 0;
}
console.log(isAnagram('anagram','nagaram'));
