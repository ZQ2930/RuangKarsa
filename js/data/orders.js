/** Data pemesanan: paket, pembayaran, status proyek, dan alur escrow. */

export const PACKAGES = [
  { name: "Basic",    price: 350000,  revisions: 1, days: 3 },
  { name: "Standard", price: 650000,  revisions: 2, days: 5 },
  { name: "Premium",  price: 1200000, revisions: 3, days: 7 },
];

export const PAYMENT_METHODS = ["Transfer Bank", "Virtual Account", "E-Wallet"];

/** Ringkasan pesanan di layar pembayaran. */
export const ORDER_SUMMARY = {
  title: "Desain Konten Media Sosial",
  packageLabel: "Paket Standard · 3 konten",
  icon: "phone",
  colorIndex: 2,
  subtotal: 1500000,
  serviceFee: 150000,
};

export const BUDGET_RANGES = ["Rp500.000 – Rp1.500.000", "Rp1.500.000 – Rp3.000.000"];

/** Tahapan proyek; indeks dipakai oleh state.projectStage. */
export const PROJECT_STAGES = ["Dibayar", "Dikerjakan", "Revisi", "Selesai"];
export const STAGE = { PAID: 1, REVISION: 2, DONE: 3 };

export const PROJECT = {
  title: "Fotografi Produk Kopi Nusantara",
  meta: "Kreator: Andi Pratama · 22 Mei 2025, 10.00 WIB",
  resultTiles: [
    { icon: "cam", colorIndex: 1 },
    { icon: "cam", colorIndex: 2 },
    { icon: "img", colorIndex: 3 },
    { icon: "box", colorIndex: 4 },
  ],
};

export const INITIAL_MESSAGES = [
  { from: "Andi", text: "Foto produk sudah saya ambil sesuai brief. Mohon dicek ya." },
  { from: "Anda", text: "Terima kasih, hasilnya bagus. Bisa perbaiki pencahayaan foto ke-3?" },
];
export const ME = "Anda";

export const ESCROW_FLOW = [
  "Pesanan dibuat",
  "Dana ditahan di rekening bersama",
  "Kreator mengerjakan",
  "UMKM menyetujui hasil",
  "Dana cair ke kreator",
];
