import { PACKAGES } from "../data/orders.js";
import { SERVICE_REVIEWS } from "../data/creators.js";
import { icon } from "../ui/icons.js";
import { tile } from "../ui/illustrations.js";
import { avatar } from "../ui/avatars.js";
import { act } from "../utils/dom.js";
import { rupiah } from "../utils/format.js";
import { state } from "../state.js";
import { backButton } from "../components/header.js";
import { priceActionBar } from "../components/actionBar.js";
import { ratingStars } from "../components/ratingStars.js";

const packageOptions = () =>
  PACKAGES.map((pkg, index) => `
    <div class="package-option ${index === state.packageIndex ? "is-selected" : ""}" role="button" tabindex="0" ${act("select-package", { index })}>
      <b>${pkg.name}</b>
      <div class="text-accent">${rupiah(pkg.price)}</div>
      <div class="text-muted">${pkg.revisions} revisi · ${pkg.days} hari</div>
    </div>`).join("");

const reviews = () =>
  SERVICE_REVIEWS.map((review, index) => `
    <div class="card row row--top mb-10">
      ${avatar(index + 1)}
      <div>
        <b>${review.name}</b> <span class="text-muted">· ${review.business}</span>
        <div>${ratingStars(5)}</div>
        <p class="text-muted mt-2">${review.text}</p>
      </div>
    </div>`).join("");

export function renderDetail() {
  const selected = PACKAGES[state.packageIndex];

  return `
    <div class="detail-cover">
      ${tile("box", 3)}
      ${backButton()}
    </div>

    <div class="pad-x mt-16">
      <h2>Desain Label &amp; Kemasan Produk</h2>

      <div class="row my-12 clickable" ${act("navigate", { screen: "profil" })}>
        ${avatar(0)}
        <div class="grow">
          <b>Nadia Putri <span class="verified">●</span></b>
          <div class="text-muted">Mahasiswa Universitas Matana</div>
        </div>
        <span class="rating-tag">${icon("star")}4,9</span>
      </div>

      <p class="text-muted detail-desc">Desain label dan kemasan yang menarik dan sesuai karakter brand Anda, untuk produk makanan, minuman, dan kosmetik.</p>

      <label>Pilih paket</label>
      <div class="row row--compact">${packageOptions()}</div>

      <div class="section-head section-head--flush"><h3>Ulasan UMKM</h3></div>
      ${reviews()}
    </div>

    ${priceActionBar({
      label: "Total",
      price: rupiah(selected.price),
      button: `<button class="btn" ${act("navigate", { screen: "pay" })}>Pesan sekarang</button>`,
    })}`;
}
