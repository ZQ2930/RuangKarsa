/** Peta navigasi: daftar layar (sidebar demo), tab bar bawah, dan tab yang aktif per layar. */

export const SCREEN_LIST = [
  { id: "home",   label: "Beranda" },
  { id: "list",   label: "Cari jasa" },
  { id: "detail", label: "Detail jasa" },
  { id: "profil", label: "Profil kreator" },
  { id: "post",   label: "Posting kebutuhan" },
  { id: "pay",    label: "Pembayaran" },
  { id: "proyek", label: "Proyek berjalan" },
  { id: "dash",   label: "Dasbor kreator" },
  { id: "ulas",   label: "Ulasan" },
];

export const TAB_ITEMS = [
  { id: "home",   label: "Beranda", icon: "home" },
  { id: "list",   label: "Cari",    icon: "search" },
  { id: "post",   label: "",        icon: "plus", primary: true },   // tombol tengah (FAB)
  { id: "proyek", label: "Proyek",  icon: "brief" },
  { id: "dash",   label: "Kreator", icon: "user" },
];

/** Layar -> id tab yang disorot. Layar yang tidak terdaftar jatuh ke "home". */
export const SCREEN_TO_TAB = {
  home: "home",
  list: "list", detail: "list",
  post: "post",
  proyek: "proyek", pay: "proyek", ulas: "proyek",
  dash: "dash", profil: "dash",
};
