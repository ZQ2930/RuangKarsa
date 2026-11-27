import { state } from "./state.js";
import { SCREENS } from "./screens/index.js";
import { renderTabBar } from "./layout/tabBar.js";
import { renderSidebar } from "./layout/sidebar.js";
import { $ } from "./utils/dom.js";

/** Gambar ulang layar aktif, tab bar, dan sidebar dari state saat ini. */
export function render() {
  $("screen").innerHTML = SCREENS[state.screen]();
  $("tabbar").innerHTML = renderTabBar();
  $("sidebar-nav").innerHTML = renderSidebar();
}
