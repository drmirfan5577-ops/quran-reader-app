// App.js — module entry point for bundlers and framework adapters.
// The static site boots from app.js, linked in index.html; this module
// exposes the same app so a bundler or framework can mount it.
import "./app.js";

export const app = {
  name: "Quran-Reader-App",
  mount(root) {
    return root || document.getElementById("app");
  },
};

export default app;
