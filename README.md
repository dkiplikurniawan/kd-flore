# K&D FLORÉ

Website toko buket untuk Darussalam, Banda Aceh. Pembeli memilih atau merancang buket, mengatur jadwal kirim, lalu menyetujui foto hasil jadinya sebelum kurir berangkat. Florist mengerjakan semuanya dari panel admin.

**Situs:** https://dkiplikurniawan.github.io/kd-flore/
**Panel admin:** https://dkiplikurniawan.github.io/kd-flore/admin.html
**Penjelasan konsep dan alur lengkap:** [docs/PANDUAN.md](docs/PANDUAN.md)

## Halaman

| Berkas | Isi |
|---|---|
| `index.html` | Beranda: momen, terlaris, cara pesan, arti bunga, contoh ulasan, tanya jawab |
| `katalog.html` | Pencarian dan saringan momen, kategori, harga, warna, jenis, bisa hari ini |
| `produk.html` | Galeri, perbandingan ukuran, kertas, pita, tambahan, kartu ucapan, perawatan |
| `rancang.html` | Buket custom dengan foto referensi dan perkiraan isi dari budget |
| `keranjang.html` | Jadwal, penerima, mode kejutan, promo, ongkir, pembayaran |
| `lacak.html` | Status, persetujuan foto, revisi, ubah jadwal, batal, komplain, ulasan |
| `akun.html` | Riwayat, favorit, alamat, pengingat tanggal penting ke kalender |
| `bantuan.html` | Ongkir, kebijakan, perawatan, data pribadi, kredit foto |
| `admin.html` | Antrean florist, cetak kartu dan label, stok, slot, promo, pelanggan, laporan |

Semua halaman tersedia dalam bahasa Indonesia dan Inggris lewat tombol **ID EN** di kanan atas. Untuk membagikan versi Inggris, tambahkan `?lang=en` di alamatnya.

## Menjalankan di komputer

Tidak ada proses build dan tidak ada pustaka tambahan.

```bash
npx serve .
```

Buka alamat yang muncul. Membuka `index.html` langsung dari folder tidak bisa karena browser memblokir modul JavaScript dari `file://`.

## Mengubah isi toko

Semua isi ada di [`assets/js/data.js`](assets/js/data.js).

- **Nomor WhatsApp:** `TOKO.whatsapp`, format `62xxxxxxxxxx`. Semua tombol chat menuju nomor ini. Nomor yang tertulis di kaki halaman ada di `assets/js/layout.js`.
- **Terjemahan Inggris:** [`assets/js/en.js`](assets/js/en.js). Kalau teks Indonesia diubah, ubah juga kuncinya di sini.
- **Produk dan harga:** daftar `PRODUK`.
- **Ongkir, promo, jam buka, FAQ:** `ONGKIR`, `PROMO_AWAL`, `TOKO`, `FAQ`.
- **Foto toko sendiri:** simpan di `assets/foto` sebagai `nama-320.webp`, `nama-480.webp`, dan `nama-720.webp` dengan rasio 4:5, lalu tulis `'assets/foto/nama'` di `FOTO`.
- **Panggung di beranda:** buket, alas, dan kelopaknya ada di `assets/panggung`, geraknya di `assets/js/panggung.js`. Semuanya gambar 3D yang dibuat khusus untuk situs ini. Skrip Blender-nya ada di [`docs/sumber-3d`](docs/sumber-3d), jalankan dengan `pip install bpy` lalu `python r_buket.py 1350 1610 72 buket.png`.
- **Bunga 3D di "Setiap bunga sudah punya kalimatnya":** modelnya di `assets/bunga` (satu berkas `.bin` per bunga, 70 sampai 450 KB, baru diunduh saat bagiannya hampir terlihat). Penampilnya `assets/js/bunga3d.js`, tanpa pustaka tambahan. Gambar `.webp` di folder yang sama dipakai kalau perangkatnya tidak mendukung atau terlalu lemah. Model dibuat dengan `python ekspor.py mawar` di `docs/sumber-3d`.
- **Empat langkah:** teksnya di `index.html`, gambar buketnya di `assets/langkah`, geraknya di `assets/js/langkah.js`.
- **Logo:** semua versi (SVG dan PNG) ada di `assets/logo`. Logo di kepala dan kaki halaman diatur di `assets/js/layout.js`, ikon tab di `assets/ikon.svg`.
- **Huruf judul:** Bodoni Moda dengan potongan yang sama seperti di logo (`assets/fonts/bodoni-kd.woff2`).
- **Warna:** `--bordeaux: #5C1628` di awal `assets/css/app.css`.

## Batas versi demo

- Data disimpan di `localStorage`, jadi hanya terlihat di browser yang sama.
- Pembayaran disimulasikan. Tidak ada uang yang ditagih.
- Panel admin belum memakai login.
- Harga, stok, promo, dan ulasan adalah contoh.

Sebelum dipakai berjualan: pasang database dan login (misalnya Supabase atau Firebase) dengan mengganti `ambil()` dan `simpan()` di `assets/js/store.js`, sambungkan payment gateway seperti Midtrans atau Xendit lewat server, dan ganti foto ilustrasi dengan foto rangkaian sendiri.

## Kredit

Sepuluh foto di `assets/foto` hanya sementara dan milik florist lain. Ganti sebelum menerima pesanan. Foto lainnya dari Unsplash. Semua kredit ada di halaman Bantuan. Huruf Bodoni Moda dan Hanken Grotesk berlisensi SIL OFL 1.1.
