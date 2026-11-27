// NationLens boot: start the hash router and re-render on navigation.
// The whole site is client-side; no network request is ever made.
import { route } from "./views.js";

// Keep scroll position under the router's control on every navigation.
history.scrollRestoration = "manual";
window.addEventListener("hashchange", route);
route();
