import { state, setState } from "./state.js";
import { navigate, goBack } from "./router.js";
import { showToast } from "./ui/toast.js";
import { $ } from "./utils/dom.js";
import { STAGE, ME } from "./data/orders.js";

/**
 * Semua interaksi pengguna. Dipanggil dari elemen dengan atribut
 *   data-action="nama" data-parameter="nilai"
 * `data` adalah dataset elemen tersebut (nilainya selalu string).
 */
const actions = {
  // --- Navigasi ---
  navigate: ({ screen }) => navigate(screen),
  back: () => goBack(),
  toast: ({ message }) => showToast(message),

  // --- Pencarian / kategori ---
  "open-category": ({ category }) => navigate("list", { category }),
  "set-category": ({ category }) => setState({ category }),

  // --- Detail jasa & pembayaran ---
  "select-package": ({ index }) => setState({ packageIndex: Number(index) }),
  "select-payment": ({ method }) => setState({ paymentMethod: method }),
  pay: () => {
    showToast("Pembayaran berhasil");
    navigate("proyek", { projectStage: STAGE.PAID });
  },

  // --- Profil ---
  "select-profile-tab": ({ tab }) => setState({ profileTab: tab }),

  // --- Posting kebutuhan ---
  "submit-need": () => {
    showToast("Kebutuhan terkirim");
    navigate("list");
  },

  // --- Proyek berjalan ---
  "send-message": () => {
    const text = $("message-input").value.trim();
    if (text) setState({ messages: [...state.messages, { from: ME, text }] });
  },
  "request-revision": () => {
    showToast("Permintaan revisi terkirim");
    setState({ projectStage: STAGE.REVISION });
  },
  "approve-result": () => {
    showToast("Dana dicairkan ke kreator");
    navigate("ulas", { projectStage: STAGE.DONE });
  },

  // --- Ulasan ---
  "set-rating": ({ value }) => setState({ rating: Number(value) }),
  "submit-review": () => {
    showToast("Ulasan terkirim");
    navigate("home");
  },
};

/** Pasang satu listener untuk seluruh dokumen (event delegation). */
export function bindActions() {
  const run = (el) => actions[el.dataset.action]?.(el.dataset);

  document.addEventListener("click", (event) => {
    const el = event.target.closest("[data-action]");
    if (el) run(el);
  });

  // Elemen non-<button> yang bisa difokus (role="button") ikut bisa diaktifkan dengan Enter/Spasi.
  document.addEventListener("keydown", (event) => {
    const el = event.target;
    if ((event.key === "Enter" || event.key === " ") && el.dataset?.action && el.tagName !== "BUTTON") {
      event.preventDefault();
      run(el);
    }
  });
}
