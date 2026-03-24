# Rollup: The JavaScript Module Bundler

### **Definition**

**Rollup** is a next-generation JavaScript module bundler that compiles small pieces of code into a larger, more complex library or application. It is primarily designed to work with **ES Modules (ESM)**—the modern standard for JavaScript modules.

---

### **The "Killer Feature": Tree Shaking**

Rollup’s claim to fame is **Tree Shaking** (Dead Code Elimination).

- Because it uses static ES Modules (`import` and `export`), Rollup can analyze your code and determine exactly which functions are actually being used.
- **Result:** It "shakes off" unused code, leaving you with the smallest, fastest bundle possible.

---

### **When to Use Rollup**

- **Building Libraries:** It is the industry standard for publishing NPM packages (e.g., React, D3, and Three.js use Rollup).
- **Flat Bundling:** It creates a "flat" output, meaning it doesn't wrap your code in extra layers of helper functions like Webpack often does.
- **Modern Workflows:** It is the engine that powers **Vite's production builds**, making it the backbone of modern web performance.

---

### **Key Concepts**

1.  **Input & Output:** You give it an entry file, and it generates a bundle in various formats like **ESM** (modern), **CommonJS** (Node.js), or **UMD** (browser scripts).
2.  **Plugins:** Like Webpack, Rollup uses plugins to handle non-JavaScript files (CSS, images) or to transpile code with Babel.
3.  **Efficiency:** It produces significantly smaller bundles than older tools because it focuses on code structure rather than just merging files.

---

### **Rollup vs. Webpack (Interview Comparison)**

| Feature            | Rollup                      | Webpack                             |
| :----------------- | :-------------------------- | :---------------------------------- |
| **Best For**       | Libraries and modern apps.  | Complex web applications.           |
| **Code Splitting** | Excellent, very efficient.  | Advanced, highly configurable.      |
| **Focus**          | Minimalism and performance. | Maximum compatibility and features. |

---

### **Interview Summary**

If an interviewer asks, _"What is Rollup?"_, a professional answer is:

> "Rollup is a module bundler that specializes in **ES Modules**. It is highly optimized for **Tree Shaking**, allowing it to produce the smallest possible bundles. While Webpack is great for complex apps, Rollup is the preferred choice for **libraries** and is the core engine behind **Vite's** production build process."
