import { ESCROW_FLOW } from "../data/orders.js";
import { icon } from "../ui/icons.js";
import { avatar } from "../ui/avatars.js";
import { act } from "../utils/dom.js";
import { state } from "../state.js";
import { backHeader } from "../components/header.js";
import { actionBar } from "../components/actionBar.js";

const starPicker = () =>
  [1, 2, 3, 4, 5].map((value) =>
    `<span class="${value <= state.rating ? "" : "is-off"}" role="button" tabindex="0" aria-label="${value} bintang" ${act("set-rating", { value })}>${icon("star")}</span>`
  ).join("");

const escrowFlow = () =>
  ESCROW_FLOW.map((label, index) => `
    <div class="row flow-step">
      <div class="avatar flow-step__num">${index + 1}</div>
      <span class="flow-step__label">${label}</span>
    </div>`).join("");

export const renderReview = () => `
  ${backHeader("Beri ulasan")}
  <div class="pad-x">
    <div class="card text-center">
      <div class="note note--soft">${icon("check")}<div><b>Proyek selesai</b>Dana sudah diteruskan ke kreator.</div></div>
      ${avatar(1, "56")}
      <b>Bagaimana hasil kerja Andi?</b>
      <div class="rating-stars">${starPicker()}</div>
      <textarea class="field" rows="3" placeholder="Tulis ulasan Anda"></textarea>
    </div>

    <div class="section-head section-head--tight"><h3>Alur proyek</h3></div>
    ${escrowFlow()}
  </div>
  ${actionBar(`<button class="btn" ${act("submit-review")}>Kirim ulasan</button>`)}`;
