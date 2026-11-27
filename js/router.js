import { state, setState } from "./state.js";
import { scrollScreenToTop } from "./utils/dom.js";

/**
 * Pindah layar. `patch` (opsional) ikut diterapkan ke state dalam satu render,
 * mis. navigate("list", { category: "Logo" }).
 */
export function navigate(screen, patch = {}) {
  const history = screen !== state.screen ? [...state.history, state.screen] : state.history;
  setState({ ...patch, screen, history });
  scrollScreenToTop();
}

export function goBack() {
  const history = [...state.history];
  const screen = history.pop() || "home";
  setState({ screen, history });
  scrollScreenToTop();
}
