import { SERVICES } from "../data/services.js";
import { PROFILE_STATS, PROFILE_TABS, PORTFOLIO_TILES, PROFILE_REVIEW } from "../data/creators.js";
import { icon } from "../ui/icons.js";
import { tile } from "../ui/illustrations.js";
import { avatar } from "../ui/avatars.js";
import { act } from "../utils/dom.js";
import { state } from "../state.js";
import { backButton } from "../components/header.js";
import { actionBar } from "../components/actionBar.js";
import { ratingStars } from "../components/ratingStars.js";
import { serviceCard } from "../components/serviceCard.js";

/** Isi tab yang sedang dipilih. */
const tabContent = () => {
  switch (state.profileTab) {
    case "Portofolio":
      return `<div class="pad-x grid-2">${PORTFOLIO_TILES.map((t) => tile(t.icon, t.colorIndex, "tile--square")).join("")}</div>`;
    case "Layanan":
      return SERVICES.slice(0, 3).map(serviceCard).join("");
    default: // "Ulasan"
      return `<div class="pad-x"><div class="card">
        <b>${PROFILE_REVIEW.name}</b> ${ratingStars(5)}
        <p class="text-muted">${PROFILE_REVIEW.text}</p>
      </div></div>`;
  }
};

export const renderProfile = () => `
  <div class="profile-cover">${backButton()}</div>

  <div class="pad-x profile-body">
    ${avatar(0, "72")}
    <h2 class="profile-name">Nadia Putri <span class="verified">●</span></h2>
    <div class="text-muted">Desainer Grafis · Mahasiswa Universitas Matana</div>
    <div class="text-muted row row--tight">${icon("pin")}Tangerang Selatan</div>

    <div class="card row mt-14">
      ${PROFILE_STATS.map((s) => `<div class="stat"><b>${s.value}</b><span class="text-muted">${s.label}</span></div>`).join("")}
    </div>
  </div>

  <div class="tabs">
    ${PROFILE_TABS.map((tab) => `<div class="tabs__item ${tab === state.profileTab ? "is-active" : ""}" role="button" tabindex="0" ${act("select-profile-tab", { tab })}>${tab}</div>`).join("")}
  </div>

  ${tabContent()}

  <div class="spacer-12"></div>
  ${actionBar(`
    <button class="btn btn--outline" ${act("navigate", { screen: "proyek" })}>Chat</button>
    <button class="btn" ${act("navigate", { screen: "pay" })}>Pesan</button>`)}`;
