import { SERVICES } from "../data/services.js";
import { BUDGET_RANGES } from "../data/orders.js";
import { icon } from "../ui/icons.js";
import { act } from "../utils/dom.js";
import { backHeader } from "../components/header.js";
import { actionBar } from "../components/actionBar.js";

const options = (items) => items.map((item) => `<option>${item}</option>`).join("");

export const renderPost = () => `
  ${backHeader("Posting kebutuhan")}
  <div class="pad-x">
    <p class="text-muted">Ceritakan kebutuhan Anda, kami carikan kreator yang cocok.</p>

    <label>Jenis jasa</label>
    <select class="field">${options(SERVICES.map((service) => service.title))}</select>

    <label>Budget</label>
    <select class="field">${options(BUDGET_RANGES)}</select>

    <label>Tenggat</label>
    <input type="date" class="field">

    <label>Deskripsi kebutuhan</label>
    <textarea class="field" rows="4" placeholder="Contoh: butuh logo untuk kedai kopi baru"></textarea>

    <label>Referensi (opsional)</label>
    <div class="field field--upload">${icon("up")}<strong>Unggah referensi</strong>JPG, PNG, PDF · maks. 10 MB</div>
  </div>
  ${actionBar(`<button class="btn" ${act("submit-need")}>Kirim kebutuhan</button>`)}`;
