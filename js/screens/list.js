import { SERVICES, CATEGORIES, CATEGORY_ALL } from "../data/services.js";
import { icon } from "../ui/icons.js";
import { act } from "../utils/dom.js";
import { state } from "../state.js";
import { backHeader } from "../components/header.js";
import { serviceCard } from "../components/serviceCard.js";

export function renderList() {
  // Simpan indeks asli agar warna ilustrasi tetap sama setelah difilter.
  const visible = SERVICES
    .map((service, index) => ({ service, index }))
    .filter(({ service }) => state.category === CATEGORY_ALL || service.category === state.category);

  const chips = [CATEGORY_ALL, ...CATEGORIES].map((category) => `
    <div class="chip ${category === state.category ? "is-active" : ""}" role="button" tabindex="0" ${act("set-category", { category })}>${category}</div>`).join("");

  const results = visible.map(({ service, index }) => serviceCard(service, index)).join("")
    || `<p class="text-muted pad-x">Belum ada jasa di kategori ini. Coba kategori lain.</p>`;

  return `
    ${backHeader("Cari jasa")}
    <div class="pad-x"><div class="search-box">${icon("search")}<input placeholder="Cari jasa kreatif"></div></div>
    <div class="chips chips--spaced">${chips}</div>
    <div class="pad-x text-muted mb-10">${visible.length} jasa tersedia di Tangerang Selatan</div>
    ${results}`;
}
