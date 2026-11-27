/** Data kreator, portofolio, dan ulasan yang tampil di berbagai layar. */

export const NEARBY_CREATORS = [
  { name: "Nadia Putri",  distanceKm: 1.2 },
  { name: "Andi Pratama", distanceKm: 1.8 },
  { name: "Siti Rahma",   distanceKm: 2.4 },
  { name: "Dewi Lestari", distanceKm: 3.0 },
];

/** Profil kreator yang ditampilkan di layar "Profil kreator". */
export const PROFILE_STATS = [
  { value: "86",  label: "Proyek" },
  { value: "4,9", label: "Rating" },
  { value: "128", label: "Ulasan" },
];
export const PROFILE_TABS = ["Portofolio", "Layanan", "Ulasan"];

/** [ikon, indeks warna] untuk tile portofolio. */
export const PORTFOLIO_TILES = [
  { icon: "img",   colorIndex: 0 },
  { icon: "phone", colorIndex: 2 },
  { icon: "box",   colorIndex: 3 },
  { icon: "pen",   colorIndex: 4 },
];

/** Ulasan di layar detail jasa. */
export const SERVICE_REVIEWS = [
  { name: "Budi Santoso", business: "Dapoor Kita", text: "Kemasan baru kami tampil lebih profesional dan penjualan naik." },
  { name: "Siti Aisyah",  business: "Kopi Seduh",  text: "Hasil sesuai ekspektasi dan komunikasinya enak." },
];

/** Ulasan di tab "Ulasan" pada profil kreator. */
export const PROFILE_REVIEW = { name: "Budi Santoso", text: "Proses cepat dan komunikasi sangat baik." };

/** Dasbor kreator. */
export const DASHBOARD_STATS = [
  { label: "Pesanan aktif", value: "12" },
  { label: "Pendapatan",    value: "Rp8,45 jt", small: true },
  { label: "Rating",        value: "4,9" },
];

export const INCOMING_ORDERS = [
  { title: "Desain Logo untuk Kafe",  meta: "Kopi Kita · 2 jam lalu",       status: "Baru",    highlight: true },
  { title: "Konten Instagram Feed",   meta: "Bunga Lestari · 5 jam lalu",   status: "Proses" },
  { title: "Desain Kemasan Produk",   meta: "Dapur Sehat · 1 hari lalu",    status: "Revisi",  highlight: true },
  { title: "Video Promosi 30 Detik",  meta: "Laundry Bersih · 1 hari lalu", status: "Selesai" },
];

export const BUSINESS_TOOLS = [
  { label: "Layanan",    icon: "pen" },
  { label: "Pendapatan", icon: "brief" },
  { label: "Tarik dana", icon: "shield" },
  { label: "Promosi",    icon: "star" },
];
