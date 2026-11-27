import { SCREEN_LIST } from "../data/navigation.js";
import { act } from "../utils/dom.js";
import { state } from "../state.js";

/** Daftar tombol "Pilih layar" di samping frame ponsel (hanya untuk demo desktop). */
export const renderSidebar = () =>
  SCREEN_LIST.map(({ id, label }) =>
    `<button class="${id === state.screen ? "is-active" : ""}" ${act("navigate", { screen: id })}>${label}</button>`
  ).join("");
