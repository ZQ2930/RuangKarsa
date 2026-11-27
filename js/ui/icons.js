/** Ikon outline 24x24 (path SVG). Pakai lewat icon(nama). */
const ICON_PATHS = {
  home:   "M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  plus:   "M12 5v14M5 12h14",
  brief:  "M4 7h16v12H4zM9 7V5h6v2",
  user:   "M20 21v-1a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v1M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  star:   "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  pin:    "M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  back:   "M15 18l-6-6 6-6",
  check:  "M5 12l5 5 9-10",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  bell:   "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  img:    "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4",
  send:   "M22 2L11 13M22 2l-7 20-4-9-9-4z",
  msg:    "M21 12a8 8 0 0 1-11.5 7.2L3 21l1.8-5.5A8 8 0 1 1 21 12z",
  cam:    "M4 8h4l2-3h4l2 3h4v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z",
  phone:  "M7 3h10v18H7zM11 18h2",
  box:    "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10",
  web:    "M3 4h18v12H3zM8 20h8M12 16v4",
  video:  "M3 5h14v14H3zM17 10l4-2v8l-4-2",
  pen:    "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
  up:     "M12 16V4M7 9l5-5 5 5M4 20h16",
};

export const icon = (name) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON_PATHS[name]}"/></svg>`;
