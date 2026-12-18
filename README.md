# K&D FLORÉ

Website toko buket untuk Darussalam, Banda Aceh. Pembeli memilih buket atau menyebutkan budget untuk buket custom, memilih cara ambil, lalu pesanannya terkirim ke WhatsApp toko dalam bentuk pesan yang sudah tersusun. Tidak ada akun, keranjang, atau pembayaran di situs. Toko tidak mengantar sendiri: pembeli mengambil di toko atau memesan Gojek atau Grab untuk menjemputnya.

**Situs:** https://kdflore.github.io/
**Penjelasan konsep dan alur lengkap:** [docs/PANDUAN.md](docs/PANDUAN.md)

## Halaman

| Berkas | Isi |
|---|---|
| `index.html` | Beranda: momen, terlaris, tiga langkah pesan, ambil atau dijemput, arti bunga, contoh ulasan, tanya jawab |
| `katalog.html` | Pencarian dan saringan momen, kategori, harga, warna, jenis, bisa hari ini |
| `produk.html` | Galeri, ukuran, kertas, tambahan, kartu ucapan, perawatan, tombol **Pesan sekarang** |
| `rancang.html` | Buket custom: budget, bentuk, bunga, nuansa, catatan, tombol **Pesan sekarang** |
| `bantuan.html` | Cara pesan, ambil di toko atau dijemput, kebijakan, perawatan, tanya jawab, kredit foto |

**Pesan sekarang** membuka satu lembar pesan berisi cara ambil (ambil sendiri atau dijemput Gojek/Grab), hari, jam, dan nama. Setelah tombol **Kirim pesanan lewat WhatsApp** ditekan, WhatsApp terbuka dengan rincian buket, harga, cara ambil, waktu, nama, dan tautan produk. Kodenya di `assets/js/pesan.js`.

Semua halaman tersedia dalam bahasa Indonesia dan Inggris lewat tombol **ID EN** di kanan atas. Untuk membagikan versi Inggris, tambahkan `?lang=en` di alamatnya. Pembeli yang memesan dari versi Inggris juga mengirim pesan WhatsApp dalam bahasa Inggris.

## Menjalankan di komputer

Tidak ada proses build dan tidak ada pustaka tambahan.

```bash
npx serve .
```

Buka alamat yang muncul. Membuka `index.html` langsung dari folder tidak bisa karena browser memblokir modul JavaScript dari `file://`.

## Mengubah isi toko

Semua isi ada di [`assets/js/data.js`](assets/js/data.js).

- **Alamat dan peta:** `TOKO.alamat` tampil di lembar pesan dan halaman Cara pesan. Isi `TOKO.peta` dengan tautan Google Maps toko, lalu tombol **Buka peta** muncul sendiri.
- **Nomor WhatsApp:** `TOKO.whatsapp`, format `62xxxxxxxxxx`. Semua pesanan dan tombol chat menuju nomor ini. Nomor yang tertulis di kaki halaman ada di `assets/js/layout.js`.
- **Jam buka dan batas hari ini:** `TOKO.buka`, `TOKO.tutup`, `TOKO.batasHariIni` (jam terakhir pesanan untuk hari yang sama), `TOKO.siapDalam` (jam yang dibutuhkan untuk merangkai). Pilihan jam ambil di lembar pesan dihitung dari sini.
- **Produk dan harga:** daftar `PRODUK`. `po` adalah jumlah hari pre-order, `hariIni: true` menandai buket yang bisa diambil hari ini, `besar: true` memunculkan saran memakai GoCar atau GrabCar.
- **Tanya jawab:** `FAQ`.
- **Terjemahan Inggris:** [`assets/js/en.js`](assets/js/en.js). Kalau teks Indonesia diubah, ubah juga kuncinya di sini.
- **Foto toko sendiri:** simpan di `assets/foto` sebagai `nama-320.webp`, `nama-480.webp`, dan `nama-720.webp` dengan rasio 4:5, lalu tulis `'assets/foto/nama'` di `FOTO`.
- **Panggung di beranda:** buket, alas, dan kelopaknya ada di `assets/panggung`, geraknya di `assets/js/panggung.js`. Semuanya gambar 3D yang dibuat khusus untuk situs ini. Skrip Blender-nya ada di [`docs/sumber-3d`](docs/sumber-3d), jalankan dengan `pip install bpy` lalu `python r_buket.py 1350 1610 72 buket.png`.
- **Bunga 3D di "Setiap bunga sudah punya kalimatnya":** modelnya di `assets/bunga` (satu berkas `.bin` per bunga, 70 sampai 450 KB, baru diunduh saat bagiannya hampir terlihat). Penampilnya `assets/js/bunga3d.js`, tanpa pustaka tambahan. Gambar `.webp` di folder yang sama dipakai kalau perangkatnya tidak mendukung atau terlalu lemah. Model dibuat dengan `python ekspor.py mawar` di `docs/sumber-3d`.
- **Tiga langkah:** teksnya di `index.html`, gambar buketnya di `assets/langkah`, geraknya di `assets/js/langkah.js`.
- **Logo:** semua versi (SVG dan PNG) ada di `assets/logo`. Logo di kepala dan kaki halaman diatur di `assets/js/layout.js`, ikon tab di `assets/ikon.svg`.
- **Huruf judul:** Bodoni Moda dengan potongan yang sama seperti di logo (`assets/fonts/bodoni-kd.woff2`).
- **Warna:** `--bordeaux: #5C1628` di awal `assets/css/app.css`.

## Yang masih contoh

- Harga, stok, dan ulasan.
- Alamat toko baru sampai "Darussalam, Banda Aceh", dan tautan peta belum diisi.
- Situs tidak menyimpan pesanan. Semua pesanan ada di chat WhatsApp toko, jadi stok di situs perlu diperbarui manual di `data.js`.

Halaman keranjang, lacak pesanan, akun, dan panel admin dari versi sebelumnya sudah dihapus supaya alur pesannya sederhana. Kodenya masih ada di riwayat git kalau suatu saat dibutuhkan.

## Kredit

Sepuluh foto di `assets/foto` hanya sementara dan milik florist lain. Ganti sebelum menerima pesanan. Foto lainnya dari Unsplash, disimpan di `assets/foto` dengan nama `u-*.webp` karena di beberapa jaringan Indonesia images.unsplash.com tidak bisa dibuka. Semua kredit ada di halaman Cara pesan. Huruf Bodoni Moda dan Hanken Grotesk berlisensi SIL OFL 1.1.
