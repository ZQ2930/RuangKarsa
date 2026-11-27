import { DASHBOARD_STATS, INCOMING_ORDERS, BUSINESS_TOOLS } from "../data/creators.js";
import { icon } from "../ui/icons.js";
import { act } from "../utils/dom.js";

const stats = () =>
  DASHBOARD_STATS.map((stat) => `
    <div class="card">
      <span class="text-muted">${stat.label}</span>
      <b ${stat.small ? 'class="stat-value--small"' : ""}>${stat.value}</b>
    </div>`).join("");

const incomingOrders = () =>
  INCOMING_ORDERS.map((order, index) => `
    <div class="order-row row row--between ${index === 0 ? "order-row--first" : ""}">
      <div>
        <b class="order-title">${order.title}</b>
        <div class="text-muted">${order.meta}</div>
      </div>
      <span class="badge ${order.highlight ? "badge--warn" : ""}">${order.status}</span>
    </div>`).join("");

const businessTools = () =>
  BUSINESS_TOOLS.map((tool) => `
    <div class="card row clickable" ${act("toast", { message: `${tool.label} segera hadir` })}>
      ${icon(tool.icon)}<b>${tool.label}</b>
    </div>`).join("");

export const renderDashboard = () => `
  <div class="topbar topbar--home">
    <div class="grow">
      <div class="text-muted">Dasbor kreator</div>
      <b>Halo, Nadia</b>
    </div>
    <div class="icon-btn" role="button" tabindex="0" aria-label="Profil" ${act("navigate", { screen: "profil" })}>${icon("user")}</div>
  </div>

  <div class="pad-x">
    <div class="stats-row">${stats()}</div>

    <div class="card mt-12">
      <div class="row row--between"><b>Pesanan masuk</b><span class="text-muted">Lihat semua</span></div>
      ${incomingOrders()}
    </div>

    <div class="section-head section-head--compact"><h3>Kelola bisnis</h3></div>
    <div class="grid-2">${businessTools()}</div>
  </div>`;
