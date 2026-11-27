import { icon } from "../ui/icons.js";
import { tile } from "../ui/illustrations.js";
import { act } from "../utils/dom.js";
import { decimalComma, rupiah } from "../utils/format.js";

/** Kartu jasa. `index` menentukan warna ilustrasi. */
export const serviceCard = (service, index) => `
  <div class="card service-card" tabindex="0" ${act("navigate", { screen: "detail" })}>
    ${tile(service.icon, index)}
    <div class="grow">
      <b class="service-card__title">${service.title}</b>
      <div class="text-muted">${service.creator} <span class="verified">●</span> Mhs. Matana</div>
      <div class="row row--compact my-4">
        <span class="rating-tag">${icon("star")}${service.rating} <span class="text-muted rating-tag__count">(${service.reviewCount})</span></span>
        <span class="text-muted">${decimalComma(service.distanceKm)} km</span>
      </div>
      <span class="text-muted">Mulai dari</span> <span class="text-accent">${rupiah(service.startingPrice)}</span>
    </div>
  </div>`;
