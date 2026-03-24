function dailyTemperatures(temps) {
  const res = Array(temps.length).fill(0);
  const st = [];
  for (let i = 0; i < temps.length; i++) {
    while (st.length && temps[i] > temps[st[st.length - 1]]) {
      const j = st.pop();
      res[j] = i - j;
    }
    st.push(i);
  }
  return res;
}

console.log(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73])); // [1,1,4,2,1,1,0,0]
