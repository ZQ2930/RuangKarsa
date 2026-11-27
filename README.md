# Ruang Karsa – Prototipe Aplikasi

Prototipe marketplace jasa kreatif untuk UMKM Tangerang Selatan. Vanilla HTML/CSS/JS, tanpa build step.

## Menjalankan

JavaScript memakai ES modules, jadi **tidak bisa dibuka dengan double-click** (`file://`).
Jalankan lewat server lokal, salah satunya:

- `npm start` (memakai `npx serve`)
- `python3 -m http.server 8000`, lalu buka http://localhost:8000
- ekstensi *Live Server* di VS Code

## Struktur

```
index.html            kerangka halaman (sidebar demo, frame ponsel, tab bar, toast)
css/
  main.css            hanya @import
  variables.css       design token + tema terang/gelap
  base.css            reset, tipografi, layout stage/ponsel
  components/         tombol, kartu, form, navigasi, feedback (toast, badge, bubble)
  screens/            gaya khusus layar (home, detail, proyek, ...)
js/
  main.js             titik masuk: subscribe + render pertama + event
  app.js              render() – memasang layar aktif, tab bar, sidebar
  state.js            state global + setState()/subscribe()
  router.js           navigate(), goBack(), peta layar -> tab aktif
  actions.js          semua handler klik (dipanggil via data-action)
  data/               data statis: layanan, kreator, ulasan, pembayaran, dll
  utils/              format.js (rupiah, angka), dom.js (escape, $)
  ui/                 icons.js, illustrations.js, avatars.js, toast.js
  components/         potongan UI reusable (header, action bar, kartu jasa, ...)
  screens/            satu file per layar + index.js (registry)
  layout/             tabBar.js, sidebar.js
```

## Cara menambah / mengubah

- **Layar baru**: buat `js/screens/xxx.js` yang mengekspor fungsi `renderXxx()`, daftarkan di
  `screens/index.js`, tambahkan ke `data/navigation.js` (sidebar + tab aktif).
- **Jasa baru**: tambah satu objek di `data/services.js` – kategori & chip filter ikut otomatis.
- **Interaksi baru**: tulis handler di `actions.js`, panggil dari HTML dengan
  `data-action="nama-aksi"` dan `data-*` untuk argumen. Tidak ada `onclick` inline.
- **Warna / tema**: ubah di `css/variables.css`.
