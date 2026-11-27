import { $ } from "../utils/dom.js";

const VISIBLE_MS = 1900;
let hideTimer;

export function showToast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => el.classList.remove("is-visible"), VISIBLE_MS);
}
