import { PAYMENT_METHODS, ORDER_SUMMARY } from "../data/orders.js";
import { icon } from "../ui/icons.js";
import { tile } from "../ui/illustrations.js";
import { act } from "../utils/dom.js";
import { rupiah } from "../utils/format.js";
import { state } from "../state.js";
import { backHeader } from "../components/header.js";
import { actionBar } from "../components/actionBar.js";

export const paymentTotal = () => ORDER_SUMMARY.subtotal + ORDER_SUMMARY.serviceFee;

export function renderPayment() {
  const total = rupiah(paymentTotal());

  const methods = PAYMENT_METHODS.map((method) => `
    <div class="payment-option ${method === state.paymentMethod ? "is-selected" : ""}" role="button" tabindex="0" ${act("select-payment", { method })}>
      ${method}<u class="payment-option__radio"></u>
    </div>`).join("");

  return `
    ${backHeader("Pembayaran")}
    <div class="pad-x">
      <div class="card">
        <div class="row">
          ${tile(ORDER_SUMMARY.icon, ORDER_SUMMARY.colorIndex, "order-summary__thumb")}
          <div class="grow">
            <b>${ORDER_SUMMARY.title}</b>
            <div class="text-muted">${ORDER_SUMMARY.packageLabel}</div>
          </div>
        </div>
        <div class="row row--between text-muted mt-14"><span>Subtotal</span><span>${rupiah(ORDER_SUMMARY.subtotal)}</span></div>
        <div class="row row--between text-muted"><span>Biaya layanan</span><span>${rupiah(ORDER_SUMMARY.serviceFee)}</span></div>
        <div class="row row--between order-summary__total"><b>Total</b><b class="text-accent text-accent--lg">${total}</b></div>
      </div>

      <div class="section-head section-head--tight"><h3>Metode pembayaran</h3></div>
      ${methods}

      <div class="note">
        ${icon("shield")}
        <div><b>Rekening bersama (escrow)</b>Dana ditahan platform dan baru dicairkan setelah Anda menyetujui hasil pekerjaan.</div>
      </div>
    </div>
    ${actionBar(`<button class="btn" ${act("pay")}>Bayar ${total}</button>`)}`;
}
