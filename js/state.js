import { CATEGORY_ALL } from "./data/services.js";
import { INITIAL_MESSAGES } from "./data/orders.js";

/** Satu-satunya sumber kebenaran untuk keadaan aplikasi. Ubah lewat setState(). */
export const state = {
  screen: "home",            // id layar aktif (lihat data/navigation.js)
  history: [],               // tumpukan layar sebelumnya untuk tombol kembali
  category: CATEGORY_ALL,    // filter di layar "Cari jasa"
  packageIndex: 1,           // paket terpilih di detail jasa
  paymentMethod: "Transfer Bank",
  profileTab: "Portofolio",
  projectStage: 1,           // lihat STAGE di data/orders.js
  rating: 5,                 // bintang di layar ulasan
  messages: [...INITIAL_MESSAGES],
};

const listeners = new Set();

/** Daftarkan fungsi yang dipanggil setiap state berubah (dipakai untuk render ulang). */
export const subscribe = (listener) => listeners.add(listener);

export function setState(patch) {
  Object.assign(state, patch);
  listeners.forEach((listener) => listener());
}
