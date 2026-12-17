# Panduan website K&D FLORÉ

Dokumen ini menjelaskan website dari sisi pembeli dan pengelola toko. Nama toko memakai K&D FLORÉ. Kota layanan, harga, ongkir, jam, dan kuota adalah **contoh** yang disesuaikan dengan toko buket lokal di Darussalam, Banda Aceh.

Tanda **(perlu server)** berarti fiturnya baru berupa simulasi di versi demo.

## 1. Gambaran umum dan konsep penjualan

**Tujuan:** pembeli bisa memesan buket sampai selesai dari HP tanpa menunggu balasan chat.

**Nilai jual**
- Pesan cepat: produk bertanda "Bisa hari ini" diantar di hari yang sama kalau dipesan sebelum jam 15.00.
- Personal: ukuran, kertas, pita, tambahan, dan teks kartu diatur sendiri.
- Transparan: foto buket jadi disetujui pembeli sebelum kurir berangkat.

**Pembeli menurut momen**

| Momen | Kebutuhan utama | Contoh produk |
|---|---|---|
| Wisuda | Ringan dibawa, harga mahasiswa, sering rombongan | Satin Mini Rp35.000, Matahari Kampus Rp85.000 |
| Pasangan dan anniversary | Kesan mewah, kejutan | Rose Burgundy Rp185.000, Gunongan Rp275.000 |
| Ulang tahun | Bisa digabung hadiah | Ulee Lheue, Beruang Merah |
| Ucapan selamat | Terlihat dari jauh, ada nama pengirim | Standing Selamat Rp650.000 |
| Duka cita | Cepat, tenang, tanpa harga di nota | Karangan Duka Rp550.000 |
| Kantor dan acara | Rutin, perlu nota | Vas Mawar Pink Rp385.000 |

**Model penjualan**
- Siap pesan di hari yang sama.
- Pre-order 2 sampai 5 hari untuk tulip, peoni, dan standing flower.
- Custom sesuai budget mulai Rp50.000, dengan foto referensi.

**Katalog:** bunga segar, kering dan preserved, artificial, uang/snack/boneka, serta standing flower dan vas meja.

**Menaikkan nilai belanja**
- Ukuran M terpilih lebih dulu, dengan perbandingan tinggi S 30 cm, M 40 cm, L 55 cm, XL 75 cm.
- Tambahan cokelat, boneka, balon, vas, dan lampu ada di halaman yang sama.
- Arti bunga membantu pembeli yang bingung memilih.
- Kode promo punya minimal belanja. Kode musiman (wisuda, Hari Ibu) dibuat dari panel admin.

## 2. Fitur dan struktur halaman

- **Beranda:** ajakan utama, momen, produk terlaris, empat langkah pesan, arti bunga, contoh ulasan berfoto, tanya jawab.
- **Katalog:** kata kunci dan saringan momen, kategori, harga, warna, jenis bunga, serta bisa hari ini. Hasil saringan tersimpan di alamat halaman sehingga bisa dibagikan.
- **Detail produk:** galeri, perbandingan ukuran, isi rangkaian, kustomisasi, pratinjau kartu, ketahanan, cara merawat, ulasan.
- **Keranjang dan checkout:** catatan florist, promo, ongkir otomatis per kecamatan, slot jam, dan "Kirim sebagai kejutan" yang menyembunyikan harga dan nama pengirim.
- **Akun:** riwayat, pelacakan, favorit, alamat penerima, dan pengingat tanggal penting yang bisa dipasang di kalender HP.

## 3. Alur order dari awal sampai selesai

```text
PEMBELI                                             TOKO

Pilih dari katalog      atau   Rancang buket
        |                           |
        +-------------+-------------+
                      |
      Atur ukuran, kertas, pita, tambahan, kartu
                      |
      Pilih jadwal: hari ini / terjadwal / ambil sendiri
                      |
      Isi pengirim dan penerima, nyalakan kejutan
                      |
      Bayar: QRIS / virtual account / e-wallet / kartu
                      |
      Konfirmasi otomatis  ------------------>  1. Pesanan masuk
                                                       |
      (masih bisa ubah jadwal atau batal)       2. Dikonfirmasi
                                                       |
                                                3. Sedang dirangkai  <---+
                                                       |                 |
      Terima foto hasil jadi  <---------------  4. Foto hasil jadi       |
                      |                                                  |
             Sudah sesuai? -- belum, tulis revisi -----------------------+
                      |
                     ya  ------------------->   5. Dalam pengiriman
                                                       |
      Buket diterima  <-----------------------  6. Selesai
                      |
      Tulis ulasan, atau lapor dalam 3 jam kalau rusak
```

1. Pilih produk, atau buka **Rancang buket** dan masukkan bunga, warna, budget, serta foto referensi.
2. Atur pilihan. Harga berubah langsung di tombol.
3. Pilih tanggal dan slot dua jam. Slot penuh atau terlewat tidak bisa dipilih.
4. Isi data pengirim dan penerima. Alamat bisa disimpan.
5. Bayar lewat payment gateway resmi, konfirmasi masuk otomatis **(perlu server)**.
6. Ikuti status di halaman **Lacak pesanan**. Perubahan dari florist muncul tanpa memuat ulang halaman.
7. Setujui foto atau minta revisi. Kurir baru berangkat setelah disetujui.

## 4. Chat, konsultasi, dan layanan pelanggan

- **Kanal:** semua tombol chat langsung membuka WhatsApp toko, +62 823-6076-0559, dengan pesan yang sudah terisi.
- **Isi pesan menyesuaikan halaman:** nama, harga, dan tautan buket dari halaman produk. Nomor pesanan dari halaman lacak. Seluruh pilihan dan budget dari halaman Rancang buket.
- **Pertanyaan umum:** jam buka, area dan ongkir, waktu pengerjaan, dan kebijakan dijawab di halaman Bantuan. Arti bunga ada di beranda dan halaman produk.
- **Florist:** menerima foto referensi, membahas warna dan budget, merevisi teks kartu, dan menawarkan pengganti saat bunga kosong.
- **Jawaban otomatis:** bisa diatur di aplikasi WhatsApp Business lewat pesan sambutan, pesan di luar jam buka, dan balasan cepat.

Tautan WhatsApp hanya bisa membawa teks. Foto referensi dilampirkan pembeli sendiri di dalam chat.

## 5. Pengiriman dan kebijakan

**Metode**
- Buket S sampai L: kurir instan, kotak penyangga, tangkai dibungkus kapas basah.
- XL, standing flower, karangan: mobil toko, tambahan Rp35.000.
- Ambil di toko: gratis.

**Kebijakan**

| Situasi | Yang terjadi |
|---|---|
| Bunga kosong | Florist menawarkan pengganti setara. Tidak diganti tanpa persetujuan. |
| Ubah jadwal atau batal | Gratis sebelum status "Sedang dirangkai". |
| Rusak, layu, tidak sesuai | Lapor dengan foto paling lambat 3 jam setelah diterima. Pilih kirim ulang atau refund. |
| Penerima tidak di tempat | Kurir menunggu 10 menit, lalu menitipkan atau mengantar di slot berikutnya. |

## 6. Panel admin

- **Ringkasan:** omzet, jumlah pesanan, rata-rata belanja, grafik 7 hari, produk paling laku, stok menipis, unduh CSV.
- **Pesanan:** antrean diurutkan dari jam kirim paling awal, unggah foto hasil, cetak kartu ucapan, cetak label kurir, tangani komplain.
- **Produk dan stok:** harga, jumlah rangkaian yang bisa dibuat, tampil atau sembunyi. Stok berkurang setelah pesanan dibayar.
- **Slot kirim:** kuota per dua jam untuk 7 hari ke depan.
- **Promo dan pelanggan:** kode potongan dan riwayat belanja tiap pelanggan.

Login admin, stok per tangkai, dan data lintas perangkat **(perlu server)**.

## 7. Kepercayaan, keamanan, dan pengalaman pengguna

- Dirancang dari layar HP lebih dulu, lalu tablet dan laptop.
- Dua bahasa, Indonesia dan Inggris. Pilihan bahasa diingat di kunjungan berikutnya.
- Tanpa pustaka tambahan. Foto dikirim sesuai ukuran layar dan dimuat saat hampir terlihat.
- Nomor kartu tidak pernah diketik di situs ini. Itu tugas halaman payment gateway.
- Data penerima hanya untuk pengantaran dan bisa dihapus dari halaman Bantuan.
- Contoh ulasan diberi label sampai ada ulasan asli.

## Contoh skenario

Rani, mahasiswa USK, mencari buket untuk wisuda kakaknya lusa. Budgetnya Rp200.000.

1. Malam itu ia membuka **Rancang buket**, memilih mawar dan baby's breath, nuansa pink, kertas bordeaux, lalu mengunggah foto dari Instagram.
2. Halaman memperkirakan 8 tangkai ukuran sedang. Ia ragu, lalu menekan **Diskusikan dulu dengan florist**. WhatsApp terbuka dengan rancangan yang sudah terisi, dan ia melampirkan fotonya di sana.
3. Florist membalas: mawar pink di foto sedang kosong, penggantinya mawar peach dengan harga sama. Rani setuju.
4. Ia menambah lampu LED Rp15.000, menulis "Akhirnya giliranmu yang difoto", memilih slot 09.00 sampai 11.00, dan menyalakan mode kejutan.
5. Totalnya Rp215.000 dan ongkir Darussalam Rp8.000. Dengan kode WISUDA10 ia membayar Rp201.500 lewat QRIS.
6. Pagi harinya foto buket masuk. Pitanya terlalu pendek, jadi ia meminta revisi. Foto kedua ia setujui.
7. Buket tiba di gedung wisuda. Kakaknya tidak melihat harga maupun nama pengirim di nota.

## Pelanggan dan admin

| Area | Pelanggan | Admin |
|---|---|---|
| Katalog | Cari, saring, simpan favorit | Atur harga, stok, dan produk yang tampil |
| Kustomisasi | Ukuran, kertas, pita, kartu, foto referensi | Baca rincian dan catatan di kartu antrean |
| Jadwal | Pilih tanggal dan slot | Atur kuota slot harian |
| Pembayaran | QRIS, virtual account, e-wallet, kartu | Lihat pesanan yang sudah dibayar |
| Produksi | Pantau status langsung | Ubah status sesuai antrean jam kirim |
| Foto hasil | Setujui atau minta revisi | Unggah foto hasil rangkaian |
| Pengiriman | Lacak, mode kejutan | Cetak label kurir dan kartu ucapan |
| Promo | Pakai kode | Buat, aktifkan, dan matikan kode |
| Chat | Satu ketukan ke WhatsApp, pesan sudah terisi | Semua chat masuk ke WhatsApp toko |
| Bahasa | Indonesia dan Inggris | Indonesia dan Inggris |
| Purna jual | Ubah jadwal, batal, komplain, ulasan | Kirim ulang atau refund |
| Data | Riwayat, alamat, pengingat | Pelanggan, omzet, produk laku, CSV |
