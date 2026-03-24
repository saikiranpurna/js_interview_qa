# Component Lifecycle in React

### **Definition**

**Component Lifecycle** refers to the series of phases a component goes through from the moment it is created and inserted into the DOM to the moment it is removed. In modern React (Functional Components), we manage these phases using the **`useEffect`** Hook.

---

### **The Three Main Phases**

1.  **Mounting (Birth):**
    - The component is created and inserted into the DOM for the first time.
    - _Functional equivalent:_ `useEffect(() => { ... }, [])` (Empty dependency array).
    - _Common tasks:_ Initial API calls, setting up subscriptions, or initializing third-party libraries.

2.  **Updating (Growth):**
    - The component re-renders because its **props** or **state** have changed.
    - _Functional equivalent:_ `useEffect(() => { ... }, [prop, state])` (Re-runs when specific values change).
    - _Common tasks:_ Re-fetching data when an ID changes or updating the DOM in response to state updates.

3.  **Unmounting (Death):**
    - The component is removed from the DOM.
    - _Functional equivalent:_ The **cleanup function** returned inside `useEffect`.
    - _Common tasks:_ Clearing timers (`setTimeout`), closing WebSocket connections, or removing event listeners to prevent **memory leaks**.

---

### **Class Components vs. Hooks (Interview Mapping)**

If an interviewer asks how Hooks relate to the "old" lifecycle methods, use this map:

| Class Lifecycle Method | Functional Hook Equivalent                      |
| :--------------------- | :---------------------------------------------- |
| `componentDidMount`    | `useEffect(() => { ... }, [])`                  |
| `componentDidUpdate`   | `useEffect(() => { ... }, [deps])`              |
| `componentWillUnmount` | `useEffect(() => { return () => { ... } }, [])` |

---

### **Key Concept: The "Commit" Phase**

React separates the **Render phase** (calculating changes) from the **Commit phase** (applying changes to the DOM). Lifecycle methods/effects always run **after** the commit phase to ensure the UI is ready before you interact with it.

---

### **Interview Summary**

If asked, _"What are lifecycle methods?"_, a professional answer is:

> "Lifecycle methods represent the different stages of a component's existence: **Mounting, Updating, and Unmounting**. In modern React, we use the `useEffect` hook to hook into these stages. This allows us to run specific code—like fetching data on mount or cleaning up resources on unmount—at exactly the right time in the component's journey."
