import { SERVICES, CATEGORY_ALL } from "../data/services.js";
import { NEARBY_CREATORS } from "../data/creators.js";
import { icon } from "../ui/icons.js";
import { tile } from "../ui/illustrations.js";
import { avatar } from "../ui/avatars.js";
import { act } from "../utils/dom.js";
import { decimalComma } from "../utils/format.js";
import { serviceCard } from "../components/serviceCard.js";

const categoryTiles = () =>
  SERVICES.map((service, index) => `
    <div class="category" ${act("open-category", { category: service.category })}>
      ${tile(service.icon, index)}${service.category}
    </div>`).join("");

const nearbyCreators = () =>
  NEARBY_CREATORS.map((creator, index) => `
    <div class="card creator-card" ${act("navigate", { screen: "profil" })}>
      ${avatar(index, "52")}
      <b>${creator.name}</b>
      <div class="text-muted">Mhs. Matana</div>
      <div class="text-muted">${decimalComma(creator.distanceKm, 1)} km</div>
    </div>`).join("");

export const renderHome = () => `
  <div class="topbar topbar--home">
    <div class="grow">
      <div class="text-muted">Selamat pagi, Rina</div>
      <div class="row row--tight text-bold">${icon("pin")}Tangerang Selatan</div>
    </div>
    <div class="icon-btn" role="button" tabindex="0" aria-label="Notifikasi" ${act("toast", { message: "Belum ada notifikasi baru" })}>${icon("bell")}</div>
  </div>

  <div class="pad-x">
    <div class="search-box" ${act("navigate", { screen: "list" })}>${icon("search")}<span>Cari desain logo, foto produk…</span></div>
  </div>

  <div class="hero">
    <h2>Kreator lokal untuk usaha Anda</h2>
    <p>Karya mahasiswa Universitas Matana. Cepat, dekat, dan dana aman.</p>
    <button class="btn" ${act("navigate", { screen: "post" })}>Posting kebutuhan</button>
    <div class="hero__avatars">${[0, 1, 2].map((variant) => avatar(variant)).join("")}</div>
  </div>

  <div class="section-head"><h3>Kategori</h3></div>
  <div class="h-scroll">${categoryTiles()}</div>

  <div class="section-head"><h3>Kreator terdekat</h3><a ${act("navigate", { screen: "list" })}>Lihat semua</a></div>
  <div class="h-scroll">${nearbyCreators()}</div>

  <div class="section-head"><h3>Jasa populer</h3><a ${act("open-category", { category: CATEGORY_ALL })}>Lihat semua</a></div>
  ${SERVICES.slice(0, 3).map(serviceCard).join("")}

  <div class="card row safe-pay">
    ${icon("shield")}
    <div><b>Pembayaran aman</b><div class="text-muted">Dana ditahan platform sampai Anda menyetujui hasil.</div></div>
  </div>`;
