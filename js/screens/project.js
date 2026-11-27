import { PROJECT, PROJECT_STAGES, ME } from "../data/orders.js";
import { icon } from "../ui/icons.js";
import { tile } from "../ui/illustrations.js";
import { act, escapeHtml } from "../utils/dom.js";
import { state } from "../state.js";
import { backHeader } from "../components/header.js";
import { actionBar } from "../components/actionBar.js";

const stepper = () =>
  PROJECT_STAGES.map((label, index) => {
    const status = index < state.projectStage ? "is-done" : index === state.projectStage ? "is-current" : "";
    const marker = index < state.projectStage ? "✓" : index + 1;
    return `<div class="stepper__step ${status}"><i class="stepper__dot">${marker}</i>${label}</div>`;
  }).join("");

const chat = () =>
  state.messages.map((message) =>
    `<div class="bubble ${message.from === ME ? "bubble--me" : ""}">${escapeHtml(message.text)}</div>`
  ).join("");

export const renderProject = () => `
  ${backHeader("Proyek saya")}
  <div class="pad-x">
    <h2 class="project-title">${PROJECT.title}</h2>
    <div class="text-muted project-meta">${PROJECT.meta}</div>

    <div class="stepper">${stepper()}</div>

    <div class="card">
      <b>Hasil pekerjaan</b>
      <div class="grid-4 mt-10">${PROJECT.resultTiles.map((t) => tile(t.icon, t.colorIndex, "tile--square")).join("")}</div>
    </div>

    <div class="section-head section-head--compact"><h3>Percakapan</h3></div>
    ${chat()}
    <div class="row mt-10">
      <input id="message-input" class="field" placeholder="Tulis pesan…">
      <div class="icon-btn icon-btn--solid" role="button" tabindex="0" aria-label="Kirim pesan" ${act("send-message")}>${icon("send")}</div>
    </div>
  </div>

  ${actionBar(`
    <button class="btn btn--outline" ${act("request-revision")}>Minta revisi</button>
    <button class="btn" ${act("approve-result")}>Setujui hasil</button>`)}`;
