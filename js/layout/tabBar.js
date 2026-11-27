import { TAB_ITEMS, SCREEN_TO_TAB } from "../data/navigation.js";
import { icon } from "../ui/icons.js";
import { act } from "../utils/dom.js";
import { state } from "../state.js";

export function renderTabBar() {
  const activeTab = SCREEN_TO_TAB[state.screen] || "home";

  return TAB_ITEMS.map((tab) => {
    if (tab.primary) {
      return `<button ${act("navigate", { screen: tab.id })} aria-label="Posting kebutuhan">
        <span class="tabbar__fab">${icon(tab.icon)}</span>
      </button>`;
    }
    const activeClass = tab.id === activeTab ? "is-active" : "";
    return `<button class="${activeClass}" ${act("navigate", { screen: tab.id })}>${icon(tab.icon)}${tab.label}</button>`;
  }).join("");
}
