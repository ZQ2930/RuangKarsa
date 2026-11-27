/**
 * Katalog jasa kreatif.
 * Menambah jasa baru cukup menambah satu objek di sini – kategori di beranda
 * dan chip filter di layar "Cari jasa" dibentuk otomatis dari daftar ini.
 *
 * icon      -> nama ikon di ui/icons.js (juga dipakai memilih ilustrasi)
 * distanceKm -> jarak kreator dari pengguna
 */
export const SERVICES = [
  { title: "Desain Logo & Identitas Brand", creator: "Rizky Maulana", rating: 4.9, reviewCount: 128, distanceKm: 2.1, startingPrice: 350000,  category: "Logo",    icon: "pen" },
  { title: "Foto Produk Komersial",         creator: "Andi Pratama",  rating: 4.8, reviewCount: 96,  distanceKm: 1.8, startingPrice: 250000,  category: "Foto",    icon: "cam" },
  { title: "Desain Konten Instagram",       creator: "Siti Rahma",    rating: 4.8, reviewCount: 64,  distanceKm: 3.2, startingPrice: 150000,  category: "Konten",  icon: "phone" },
  { title: "Desain Label & Kemasan",        creator: "Nadia Putri",   rating: 4.8, reviewCount: 38,  distanceKm: 2.5, startingPrice: 300000,  category: "Kemasan", icon: "box" },
  { title: "Pembuatan Website UMKM",        creator: "Fajar Nugroho", rating: 4.9, reviewCount: 12,  distanceKm: 4.0, startingPrice: 1500000, category: "Website", icon: "web" },
  { title: "Video Promosi Pendek",          creator: "Dewi Lestari",  rating: 4.9, reviewCount: 76,  distanceKm: 3.7, startingPrice: 500000,  category: "Video",   icon: "video" },
];

export const CATEGORY_ALL = "Semua";
export const CATEGORIES = SERVICES.map((service) => service.category);
