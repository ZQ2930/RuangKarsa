export const $ = (id) => document.getElementById(id);

export const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

/**
 * Membuat atribut data-action untuk template HTML.
 *   act("navigate", { screen: "list" })  ->  data-action="navigate" data-screen="list"
 * Handler-nya didaftarkan di js/actions.js.
 */
export const act = (action, params = {}) =>
  [`data-action="${action}"`, ...Object.entries(params).map(([key, value]) => `data-${key}="${escapeHtml(value)}"`)].join(" ");

export const scrollScreenToTop = () => { $("screen").scrollTop = 0; };
