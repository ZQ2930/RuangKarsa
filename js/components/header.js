import { icon } from "../ui/icons.js";
import { act } from "../utils/dom.js";

/** Tombol kembali bulat – dipakai sendiri atau di dalam header/cover. */
export const backButton = (extraClass = "") =>
  `<div class="icon-btn ${extraClass}" role="button" tabindex="0" aria-label="Kembali" ${act("back")}>${icon("back")}</div>`;

/** Header sticky: tombol kembali + judul. */
export const backHeader = (title) =>
  `<div class="topbar">${backButton()}<b>${title}</b></div>`;
