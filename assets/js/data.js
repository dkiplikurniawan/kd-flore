// Semua isi toko ada di file ini: identitas, foto, produk, ongkir, promo, FAQ.
// Ubah di sini, seluruh halaman ikut berubah.

export const TOKO = {
  nama: 'K&D FLORÉ',
  kota: 'Banda Aceh',
  alamat: 'Darussalam, Banda Aceh',
  // Semua tombol chat membuka WhatsApp ke nomor ini. Format 62xxxxxxxxxx.
  whatsapp: '6282360760559',
  buka: 9,
  tutup: 21,
  batasHariIni: 15, // pesanan same-day ditutup jam 15.00 WIB
  kuotaPerSlot: 6,
  biayaMobil: 35000, // rangkaian besar diantar mobil toko
};

export const FOTO = {
  // Foto sementara di folder assets/foto, ganti dengan foto rangkaian toko.
  lautDalam: 'assets/foto/laut-dalam',
  lautDalamDekat: 'assets/foto/laut-dalam-dekat',
  anggrekBordeaux: 'assets/foto/anggrek-bordeaux',
  anggrekBordeauxDekat: 'assets/foto/anggrek-bordeaux-dekat',
  senyap: 'assets/foto/senyap',
  senyapDekat: 'assets/foto/senyap-dekat',
  lilyHujan: 'assets/foto/lily-hujan',
  lilyHujanDekat: 'assets/foto/lily-hujan-dekat',
  suratMalam: 'assets/foto/surat-malam',
  suratMalamDekat: 'assets/foto/surat-malam-dekat',
  tamanBintang: 'assets/foto/taman-bintang',
  tamanBintangDekat: 'assets/foto/taman-bintang-dekat',
  bintangTimur: 'assets/foto/bintang-timur',
  bintangTimurDekat: 'assets/foto/bintang-timur-dekat',
  pasarMalam: 'assets/foto/pasar-malam',
  pasarMalamDekat: 'assets/foto/pasar-malam-dekat',
  merahBiru: 'assets/foto/merah-biru',
  merahBiruDekat: 'assets/foto/merah-biru-dekat',
  langitPagi: 'assets/foto/langit-pagi',
  langitPagiDekat: 'assets/foto/langit-pagi-dekat',
  // Foto dari Unsplash
  hero: 'photo-1684826120615-09297bfa5495',
  mawarBurgundy: 'photo-1681578582174-2bcb391b2e03',
  mawarKotak: 'photo-1581264692636-3cf6f29655c2',
  mawarGelap: 'photo-1673026448806-6d6c00bbba29',
  mawarMerahDekat: 'photo-1518709779341-56cf4535e94b',
  mawarMerahLebar: 'photo-1681253279503-dc26b2ad87d3',
  mawarKebun: 'photo-1737387382414-564c4247c12b',
  mawarPeluk: 'photo-1764931531445-2564827e5bae',
  mawarPink: 'photo-1523693916903-027d144a2b7d',
  mawarPinkVas: 'photo-1679621711784-8485ebe333f5',
  mawarPutih: 'photo-1575119437835-e574de972888',
  mawarPutihGelap: 'photo-1717785386175-dfeb8237a4e7',
  mawarSatin: 'photo-1733817372873-d665eed8f64c',
  mawarJingga: 'photo-1494336850228-54adc1dd87ad',
  tulipKraft: 'photo-1615385639736-362b69696227',
  tulipPutih: 'photo-1589994160839-163cd867cfe8',
  tulipDekat: 'photo-1615669527168-8766827a7159',
  lilyVas: 'photo-1685307298280-a6655309a0bf',
  lilyGelap: 'photo-1712246414027-57cae99e6773',
  hydrangeaBiru: 'photo-1661502260595-9c5ba6ab1962',
  hydrangeaBiruDekat: 'photo-1661502259301-44b0db9b9921',
  babyPink: 'photo-1547997406-70a990238b29',
  babyPastel: 'photo-1592309487290-2cf1e17b4623',
  babyHitam: 'photo-1706102865299-d02e5d204ff8',
  babyGelap: 'photo-1648170037882-dbc37e0789e4',
  anyelirPeach: 'photo-1652346072098-cfc2e94d30e7',
  anyelirVas: 'photo-1532348180050-a3f7dbe27642',
  matahari: 'photo-1567696153798-9111f9cd3d0d',
  peoniKraft: 'photo-1557925923-6885735abfb1',
  peoniGelap: 'photo-1507437072862-10c124d3596b',
  ungu: 'photo-1680563094046-5d846e2c59d1',
  kering: 'photo-1622658641558-235f26dd270b',
  keringPutih: 'photo-1622658641561-fe2ca339b039',
  keringAmplop: 'photo-1619260288316-1dc66c32b718',
  artifisial: 'photo-1670924521593-5ad195b0cf63',
  artifisialDekat: 'photo-1670924521463-ff9d33f67393',
  beruangMerah: 'photo-1773212666407-b83982be3ab2',
  beruangPink: 'photo-1772688167986-2653c82cbee8',
  kaleng: 'photo-1666588087760-0db641607f9f',
  standing: 'photo-1605644651653-b93460b7fb98',
  duka: 'photo-1758334587549-0c80dbf4dd3e',
  wisuda: 'photo-1790669707820-f4202473a45e',
  wisudaDuduk: 'photo-1790669708638-192a4c3981dc',
  rakBuket: 'photo-1565695951564-007d8f297e48',
  tanganFlorist: 'photo-1691258822319-6e0093fb8b46',
  mejaFlorist: 'photo-1708519655503-f8b8a08bdf35',
  liarGelap: 'photo-1596238276574-b3e8d40fbafb',
  campur: 'photo-1487530811176-3780de880c2d',
  campurTangan: 'photo-1771678583178-6952dcb0724d',
  etalase: 'photo-1652180126225-403b102484b0',
};

export const KATEGORI = [
  { id: 'segar', nama: 'Bunga segar' },
  { id: 'kering', nama: 'Kering & preserved' },
  { id: 'artifisial', nama: 'Artificial' },
  { id: 'isi', nama: 'Uang, snack & boneka' },
  { id: 'vas', nama: 'Standing & vas meja' },
];

export const MOMEN = [
  { id: 'wisuda', nama: 'Wisuda', teks: 'Untuk yang akhirnya sidang juga.', foto: 'wisuda', fy: 0.4 },
  { id: 'pasangan', nama: 'Pasangan & anniversary', teks: 'Mawar burgundy, atau satu kotak Gunongan.', foto: 'mawarPeluk', fy: 0.45 },
  { id: 'ulang-tahun', nama: 'Ulang tahun', teks: 'Bisa ditemani boneka, cokelat, dan balon.', foto: 'tamanBintang', fy: 0.5 },
  { id: 'selamat', nama: 'Ucapan selamat', teks: 'Toko baru, jabatan baru, rumah baru.', foto: 'standing', fy: 0.4 },
  { id: 'duka', nama: 'Duka cita', teks: 'Rangkaian putih yang tenang, diantar tepat waktu.', foto: 'mawarPutihGelap', fy: 0.4 },
  { id: 'kantor', nama: 'Kantor & acara', teks: 'Vas meja rutin, hadiah tamu, standing flower.', foto: 'mawarPinkVas', fy: 0.35 },
];

export const JENIS = ['Mawar', 'Tulip', 'Lily', 'Hydrangea', 'Anyelir', "Baby's breath", 'Matahari', 'Peoni', 'Campuran'];

export const NUANSA = [
  { id: 'merah', nama: 'Merah', hex: '#8E1B2E' },
  { id: 'pink', nama: 'Pink', hex: '#E7A3B2' },
  { id: 'putih', nama: 'Putih', hex: '#FBF7F4' },
  { id: 'jingga', nama: 'Jingga', hex: '#E29A63' },
  { id: 'kuning', nama: 'Kuning', hex: '#E5B93C' },
  { id: 'biru', nama: 'Biru', hex: '#3F63A8' },
  { id: 'ungu', nama: 'Ungu', hex: '#8A6BA8' },
  { id: 'krem', nama: 'Krem', hex: '#D9C3A5' },
  { id: 'gelap', nama: 'Gelap', hex: '#1F1A1C' },
];

// Pengali harga dan tinggi kira-kira per ukuran buket.
export const UKURAN = [
  { id: 'S', kali: 1, cm: 30, teks: 'Pas di genggaman' },
  { id: 'M', kali: 1.5, cm: 40, teks: 'Paling umum untuk hadiah' },
  { id: 'L', kali: 2.1, cm: 55, teks: 'Penuh dan terlihat di foto' },
  { id: 'XL', kali: 3, cm: 75, teks: 'Dipeluk dua tangan' },
];

export const WRAPPING = [
  { nama: 'Bordeaux', hex: '#5C1628' },
  { nama: 'Putih susu', hex: '#F6F1EC' },
  { nama: 'Pink pudar', hex: '#E6C2C4' },
  { nama: 'Kraft', hex: '#B98E63' },
  { nama: 'Sage', hex: '#9CA68C' },
  { nama: 'Hitam', hex: '#1F1A1C' },
];

export const PITA = [
  { nama: 'Satin burgundy', hex: '#7A1F35' },
  { nama: 'Satin putih', hex: '#FFFFFF' },
  { nama: 'Satin emas', hex: '#C9A15A' },
  { nama: 'Tali rami', hex: '#A98B62' },
];

export const TAMBAHAN = [
  { id: 'cokelat', nama: 'Cokelat isi 8', harga: 45000 },
  { id: 'boneka', nama: 'Boneka beruang kecil', harga: 55000 },
  { id: 'balon', nama: 'Balon foil', harga: 25000 },
  { id: 'vas', nama: 'Vas kaca bening', harga: 60000 },
  { id: 'lampu', nama: 'Lampu LED tumblr', harga: 15000 },
];

const p = (o) => ({ hariIni: true, stok: 8, ukuran: true, besar: false, detail: [], ...o });

export const PRODUK = [
  p({ id: 'laut-dalam', nama: 'Laut Dalam', sub: 'Lily biru dan matthiola putih, kertas hitam', kat: 'segar', jenis: ['Lily', 'Campuran'], nuansa: ['biru', 'gelap'], momen: ['pasangan', 'ulang-tahun', 'selamat'], harga: 365000, terlaris: true, stok: 5, foto: 'lautDalam', dekat: 'lautDalamDekat', detail: ['lilyGelap'], isi: ['3 lily biru', 'Matthiola putih', 'Delphinium dan scabiosa', 'Kertas hitam tebal'], tahan: '5 sampai 7 hari', cerita: 'Lilynya diwarnai tangan, jadi birunya tidak pernah sama persis di tiap kelopak.' }),
  p({ id: 'anggrek-bordeaux', nama: 'Anggrek Bordeaux', sub: 'Lily dan anggrek burgundy, kertas bordeaux', kat: 'artifisial', jenis: ['Lily', 'Campuran'], nuansa: ['merah', 'gelap'], momen: ['pasangan', 'ulang-tahun'], harga: 425000, terlaris: true, stok: 6, foto: 'anggrekBordeaux', dekat: 'anggrekBordeauxDekat', detail: ['artifisialDekat'], isi: ['2 lily merah muda', 'Anggrek bulan burgundy', 'Anthurium gelap', 'Kertas bordeaux dan abu'], tahan: 'Bertahun-tahun, cukup dibersihkan dari debu', cerita: 'Warna toko kami dalam satu buket. Anggreknya menjuntai sampai ke pita.' }),
  p({ id: 'senyap', nama: 'Senyap', sub: 'Gladiol biru, mawar hitam, satu lily putih', kat: 'segar', jenis: ['Lily', 'Mawar', 'Campuran'], nuansa: ['biru', 'gelap'], momen: ['pasangan', 'ulang-tahun'], harga: 395000, terlaris: true, stok: 4, foto: 'senyap', dekat: 'senyapDekat', detail: ['mawarPutihGelap'], isi: ['4 gladiol biru', '5 mawar hitam', '1 lily putih', 'Eryngium dan dusty miller'], tahan: '5 sampai 7 hari', cerita: 'Gelap dan tenang, dengan satu lily putih sebagai titik terangnya.' }),
  p({ id: 'lily-hujan', nama: 'Lily Hujan', sub: "Lily biru, mawar hitam, baby's breath", kat: 'segar', jenis: ['Lily', 'Mawar', "Baby's breath"], nuansa: ['biru', 'gelap'], momen: ['ulang-tahun', 'pasangan'], harga: 375000, terlaris: true, stok: 5, foto: 'lilyHujan', dekat: 'lilyHujanDekat', detail: ['babyGelap'], isi: ['4 lily biru', '4 mawar hitam', "Baby's breath putih", 'Kertas hitam dan pita satin'], tahan: '5 sampai 7 hari', cerita: 'Kelopaknya besar dan terbuka penuh. Paling bagus difoto dari depan.' }),
  p({ id: 'taman-bintang', nama: 'Taman Bintang', sub: 'Lisianthus ungu, daisy, dan bintang kertas', kat: 'segar', jenis: ['Campuran', 'Mawar'], nuansa: ['ungu', 'biru', 'gelap'], momen: ['ulang-tahun', 'wisuda'], harga: 450000, terlaris: true, stok: 4, foto: 'tamanBintang', dekat: 'tamanBintangDekat', detail: ['campur'], isi: ['Lisianthus ungu dan putih', 'Daisy dan aster', 'Mawar merah', 'Bintang kertas kuning'], tahan: '5 sampai 7 hari', cerita: 'Ramai seperti halaman belakang di malam hari. Kartu ucapannya dijepit di atas.' }),
  p({ id: 'langit-pagi', nama: 'Langit Pagi', sub: 'Anyelir putih dan tweedia biru, kertas hitam', kat: 'segar', jenis: ['Anyelir', 'Campuran'], nuansa: ['putih', 'biru'], momen: ['wisuda', 'selamat', 'ulang-tahun'], harga: 285000, terlaris: true, stok: 7, foto: 'langitPagi', dekat: 'langitPagiDekat', detail: ['hydrangeaBiruDekat'], isi: ['8 anyelir putih', 'Tweedia biru', 'Daisy', 'Kertas hitam dan tisu biru'], tahan: '7 sampai 10 hari', cerita: 'Yang paling terang di antara buket berkertas hitam. Ringan dan awet.' }),
  p({ id: 'surat-malam', nama: 'Surat Malam', sub: 'Buket kecil biru tua dengan kartu ucapan', kat: 'segar', jenis: ['Mawar', 'Tulip', 'Campuran'], nuansa: ['biru', 'gelap'], momen: ['pasangan', 'ulang-tahun', 'wisuda'], harga: 225000, stok: 8, foto: 'suratMalam', dekat: 'suratMalamDekat', detail: ['mawarKebun'], isi: ['1 mawar biru tua', '1 tulip biru', 'Matthiola biru', 'Daun biru tua'], tahan: '4 sampai 6 hari', cerita: 'Kecil dan rapi, dengan kartu yang langsung terbaca.' }),
  p({ id: 'bintang-timur', nama: 'Bintang Timur', sub: 'Gerbera kuning, tulip biru, mawar kuning', kat: 'segar', jenis: ['Campuran', 'Mawar', 'Tulip'], nuansa: ['kuning', 'biru'], momen: ['wisuda', 'selamat', 'ulang-tahun'], harga: 435000, stok: 4, foto: 'bintangTimur', dekat: 'bintangTimurDekat', detail: ['tulipDekat'], isi: ['1 gerbera kuning', '2 mawar kuning', 'Tulip biru dan jingga', 'Pita biru dan kuning'], tahan: '4 sampai 6 hari', cerita: 'Kuning dan biru, untuk hari yang memang harus dirayakan.' }),
  p({ id: 'pasar-malam', nama: 'Pasar Malam', sub: 'Lily, iris, dan calla warna-warni, kertas biru tua', kat: 'artifisial', jenis: ['Lily', 'Campuran'], nuansa: ['jingga', 'biru', 'gelap'], momen: ['ulang-tahun', 'selamat'], harga: 340000, stok: 6, foto: 'pasarMalam', dekat: 'pasarMalamDekat', detail: ['artifisialDekat'], isi: ['2 lily', '1 iris biru', '1 calla jingga', 'Anggrek biru dan poppy'], tahan: 'Bertahun-tahun, cukup dibersihkan dari debu', cerita: 'Setiap tangkai warnanya beda, tapi tetap rukun di satu kertas.' }),
  p({ id: 'merah-biru', nama: 'Merah Biru', sub: 'Mawar merah, lily biru, kertas perak dan hitam', kat: 'segar', jenis: ['Mawar', 'Lily', 'Campuran'], nuansa: ['merah', 'biru', 'gelap'], momen: ['selamat', 'kantor', 'wisuda'], harga: 475000, stok: 3, foto: 'merahBiru', dekat: 'merahBiruDekat', detail: ['mawarMerahDekat'], isi: ['Mawar dan gladiol merah', '2 lily biru', 'Anyelir putih', 'Kertas perak dan hitam'], tahan: '5 sampai 7 hari', cerita: 'Besar dan tegas. Terlihat dari ujung ruangan.' }),
  p({ id: 'rose-burgundy', nama: 'Rose Burgundy', sub: "Mawar burgundy, baby's breath, eucalyptus", kat: 'segar', jenis: ['Mawar', "Baby's breath"], nuansa: ['merah', 'putih'], momen: ['pasangan', 'ulang-tahun'], harga: 185000, terlaris: true, stok: 14, foto: 'mawarBurgundy', fx: 0.36, fy: 0.74, z: 1.5, detail: ['mawarGelap'], isi: ['7 mawar burgundy', "3 tangkai baby's breath", 'Daun eucalyptus'], tahan: '5 sampai 7 hari', cerita: 'Buket khas toko. Merah tuanya sengaja dipilih yang hampir bordeaux, dibungkus kertas putih supaya warnanya yang bicara.' }),
  p({ id: 'seulawah', nama: 'Seulawah', sub: 'Selusin mawar merah tua diikat tali rami', kat: 'segar', jenis: ['Mawar'], nuansa: ['merah'], momen: ['pasangan'], harga: 245000, terlaris: true, stok: 9, foto: 'hero', fy: 0.42, detail: ['mawarMerahDekat'], isi: ['12 mawar merah tua', 'Daun ruscus', 'Ikatan tali rami'], tahan: '5 sampai 7 hari', cerita: 'Tanpa kertas, tanpa hiasan. Selusin mawar dengan tangkai terikat, untuk yang suka bunga apa adanya.' }),
  p({ id: 'gunongan', nama: 'Gunongan', sub: 'Mawar dalam kotak putih berpita', kat: 'segar', jenis: ['Mawar', "Baby's breath"], nuansa: ['merah', 'putih'], momen: ['pasangan', 'ulang-tahun'], harga: 275000, stok: 5, foto: 'mawarKotak', fy: 0.35, detail: ['mawarKebun'], isi: ['9 mawar merah tua', "Baby's breath", 'Kotak kaku dan pita satin'], tahan: '5 sampai 6 hari', cerita: 'Namanya dari taman di Banda Aceh yang dibangun sultan untuk permaisurinya. Berdiri sendiri di meja, tidak perlu vas.' }),
  p({ id: 'ulee-lheue', nama: 'Ulee Lheue', sub: 'Mawar pink dan aster kuning, kertas putih', kat: 'segar', jenis: ['Mawar', 'Campuran'], nuansa: ['pink', 'putih', 'kuning'], momen: ['ulang-tahun', 'wisuda'], harga: 165000, terlaris: true, stok: 11, foto: 'mawarPink', fy: 0.5, detail: ['mawarPinkVas'], isi: ['6 mawar pink', 'Aster mini', 'Daun hijau'], tahan: '5 sampai 7 hari', cerita: 'Warna langit sore di pelabuhan. Ramai, tapi tetap lembut.' }),
  p({ id: 'lhoknga', nama: 'Lhoknga', sub: "Hydrangea biru dan baby's breath", kat: 'segar', jenis: ['Hydrangea', "Baby's breath"], nuansa: ['biru', 'putih'], momen: ['wisuda', 'selamat'], harga: 210000, terlaris: true, stok: 6, foto: 'hydrangeaBiru', fy: 0.42, detail: ['hydrangeaBiruDekat'], isi: ['2 kuntum hydrangea biru', "Baby's breath penuh", 'Pita satin biru'], tahan: '4 sampai 6 hari', cerita: 'Biru laut dan busa putihnya. Sering dipilih untuk toga berwarna gelap.' }),
  p({ id: 'awan-pink', nama: 'Awan Pink', sub: "Baby's breath pink, kertas putih berlapis", kat: 'segar', jenis: ["Baby's breath"], nuansa: ['pink'], momen: ['wisuda', 'ulang-tahun'], harga: 125000, terlaris: true, stok: 16, foto: 'babyPink', fy: 0.4, detail: ['babyGelap'], isi: ["1 ikat besar baby's breath pink", 'Kertas tissue dan wrapping putih'], tahan: '7 sampai 10 hari, lalu bisa dikeringkan', cerita: 'Ringan dibawa, tahan lama, dan tetap cantik setelah kering.' }),
  p({ id: 'pelangi-kraft', nama: 'Pelangi Kraft', sub: "Baby's breath pastel, kertas kraft", kat: 'segar', jenis: ["Baby's breath"], nuansa: ['pink', 'biru', 'krem'], momen: ['wisuda', 'ulang-tahun'], harga: 95000, stok: 12, foto: 'babyPastel', fx: 0.6, fy: 0.42, z: 1.25, detail: ['babyPink'], isi: ["Baby's breath pink, biru, dan krem", 'Kertas kraft', 'Tali rami'], tahan: '7 sampai 10 hari, lalu bisa dikeringkan', cerita: 'Pilihan ramah kantong mahasiswa yang tetap kelihatan penuh.' }),
  p({ id: 'matahari-kampus', nama: 'Matahari Kampus', sub: 'Satu bunga matahari, daun liar, kraft', kat: 'segar', jenis: ['Matahari', 'Campuran'], nuansa: ['kuning', 'krem'], momen: ['wisuda', 'selamat'], harga: 85000, terlaris: true, stok: 18, foto: 'matahari', fx: 0.45, fy: 0.5, detail: ['rakBuket'], isi: ['1 bunga matahari', 'Daun dan bunga liar', 'Kertas kraft'], tahan: '5 sampai 7 hari', cerita: 'Buket kecil yang mudah dibawa dari gerbang kampus sampai ke gedung wisuda.' }),
  p({ id: 'lamnyong', nama: 'Lamnyong', sub: 'Campuran lilac dan ungu, kertas tipis', kat: 'segar', jenis: ['Campuran', 'Mawar'], nuansa: ['ungu', 'pink'], momen: ['wisuda', 'ulang-tahun'], harga: 175000, stok: 7, foto: 'ungu', fy: 0.42, detail: ['campur'], isi: ['Mawar lilac', 'Aster ungu', 'Statice dan filler'], tahan: '5 sampai 7 hari', cerita: 'Dinamai dari jembatan menuju Darussalam yang dilewati hampir semua mahasiswa.' }),
  p({ id: 'senja-syiah-kuala', nama: 'Senja Syiah Kuala', sub: 'Mawar jingga dan anyelir putih', kat: 'segar', jenis: ['Mawar', 'Anyelir'], nuansa: ['jingga', 'putih'], momen: ['selamat', 'ulang-tahun', 'wisuda'], harga: 195000, stok: 8, foto: 'mawarJingga', fy: 0.5, detail: ['anyelirPeach'], isi: ['6 mawar jingga', '5 anyelir putih', 'Daun hijau tua'], tahan: '6 sampai 9 hari', cerita: 'Hangat tanpa terasa romantis, jadi aman untuk atasan, dosen, atau sahabat.' }),
  p({ id: 'anyelir-peach', nama: 'Anyelir Peach', sub: 'Anyelir peach dan eucalyptus', kat: 'segar', jenis: ['Anyelir'], nuansa: ['jingga', 'krem'], momen: ['ulang-tahun', 'selamat'], harga: 155000, stok: 10, foto: 'anyelirPeach', fx: 0.62, fy: 0.5, detail: ['anyelirVas'], isi: ['10 anyelir peach', 'Daun eucalyptus', 'Kertas krem'], tahan: '10 sampai 14 hari', cerita: 'Paling awet di antara bunga segar. Cocok untuk ibu yang suka merawat vasnya sendiri.' }),
  p({ id: 'blang-padang', nama: 'Blang Padang', sub: "Baby's breath dalam bungkus hitam", kat: 'segar', jenis: ["Baby's breath"], nuansa: ['putih', 'gelap'], momen: ['wisuda', 'pasangan'], harga: 150000, stok: 9, foto: 'babyHitam', fy: 0.42, detail: ['babyGelap'], isi: ["1 ikat besar baby's breath putih", 'Wrapping hitam doff', 'Pita organza'], tahan: '7 sampai 10 hari, lalu bisa dikeringkan', cerita: 'Putih di atas hitam. Tegas di foto, sederhana di tangan.' }),
  p({ id: 'mawar-putih', nama: 'Mawar Putih', sub: 'Lima tangkai mawar putih, tanpa kertas', kat: 'segar', jenis: ['Mawar'], nuansa: ['putih'], momen: ['duka', 'selamat'], harga: 110000, stok: 13, foto: 'mawarPutih', fy: 0.45, detail: ['mawarPutihGelap'], isi: ['5 mawar putih', 'Ikatan pita satin putih'], tahan: '5 sampai 7 hari', cerita: 'Untuk kalimat yang sulit diucapkan. Bisa diantar ke rumah duka tanpa nota harga.' }),
  p({ id: 'tulip-kraft', nama: 'Tulip Merah Kraft', sub: 'Tulip merah impor, pre-order 3 hari', kat: 'segar', jenis: ['Tulip'], nuansa: ['merah'], momen: ['pasangan', 'ulang-tahun'], harga: 320000, hariIni: false, po: 3, stok: 4, foto: 'tulipKraft', fy: 0.42, detail: ['tulipDekat'], isi: ['10 tulip merah', 'Kertas kraft tebal'], tahan: '4 sampai 6 hari', cerita: 'Tulip didatangkan dingin sesuai pesanan, jadi perlu tiga hari sebelum dirangkai.' }),
  p({ id: 'tulip-putih', nama: 'Tulip Putih', sub: 'Tulip putih impor, pre-order 3 hari', kat: 'segar', jenis: ['Tulip'], nuansa: ['putih'], momen: ['selamat', 'pasangan', 'duka'], harga: 350000, hariIni: false, po: 3, stok: 4, foto: 'tulipPutih', fy: 0.4, detail: ['tulipDekat'], isi: ['10 tulip putih', 'Kertas abu lembut'], tahan: '4 sampai 6 hari', cerita: 'Bersih dan tenang. Kuncupnya membuka pelan sampai hari ketiga.' }),
  p({ id: 'peoni-kraft', nama: 'Peoni Putih', sub: 'Peoni musiman, pre-order 5 hari', kat: 'segar', jenis: ['Peoni'], nuansa: ['putih', 'krem'], momen: ['pasangan', 'selamat'], harga: 380000, hariIni: false, po: 5, stok: 3, foto: 'peoniKraft', fy: 0.42, detail: ['peoniGelap'], isi: ['6 peoni putih', 'Kertas kraft'], tahan: '4 sampai 5 hari', cerita: 'Hanya ada di musimnya. Di luar musim, florist akan menawarkan pengganti dan menunggu persetujuanmu.' }),
  p({ id: 'kering-krem', nama: 'Kering Krem', sub: 'Buket kering kecil, kertas pink pudar', kat: 'kering', jenis: ['Campuran'], nuansa: ['krem', 'pink'], momen: ['wisuda', 'ulang-tahun'], harga: 120000, stok: 20, foto: 'kering', fy: 0.45, detail: ['keringPutih'], isi: ['Mawar kering', 'Lagurus dan statice', 'Kertas doff'], tahan: '1 sampai 2 tahun bila dijauhkan dari lembap', cerita: 'Tidak perlu air. Aman dikirim sehari sebelum acara.' }),
  p({ id: 'kering-sage', nama: 'Kering Sage', sub: 'Bunga kering hijau keabu-abuan', kat: 'kering', jenis: ['Campuran'], nuansa: ['putih', 'krem'], momen: ['pasangan', 'selamat'], harga: 135000, stok: 15, foto: 'keringPutih', fy: 0.4, detail: ['kering'], isi: ['Eucalyptus preserved', 'Bunga kering putih', 'Pita katun'], tahan: '1 sampai 2 tahun bila dijauhkan dari lembap', cerita: 'Dipajang di meja kerja, tetap sama bulan depan.' }),
  p({ id: 'amplop-kering', nama: 'Amplop Bunga', sub: 'Bunga kering dalam amplop surat', kat: 'kering', jenis: ['Campuran'], nuansa: ['biru', 'krem'], momen: ['ulang-tahun', 'pasangan'], harga: 65000, ukuran: false, stok: 22, foto: 'keringAmplop', fy: 0.5, detail: ['kering'], isi: ['Bunga kering biru dan putih', 'Amplop kraft', 'Kartu kosong untuk ditulis tangan'], tahan: '1 tahun bila disimpan kering', cerita: 'Surat yang isinya bunga. Muat di tas kecil.' }),
  p({ id: 'satin-mini', nama: 'Satin Mini Wisuda', sub: 'Satu mawar satin, siap bawa', kat: 'artifisial', jenis: ['Mawar'], nuansa: ['pink', 'ungu'], momen: ['wisuda'], harga: 35000, ukuran: false, terlaris: true, stok: 40, foto: 'mawarSatin', fy: 0.45, detail: ['artifisialDekat'], isi: ['1 mawar satin', 'Wrapping transparan', 'Pita'], tahan: 'Bertahun-tahun, cukup dibersihkan dari debu', cerita: 'Buket paling murah di toko. Banyak yang memesan sepuluh sekaligus untuk satu angkatan.' }),
  p({ id: 'kendi-artifisial', nama: 'Mawar Kendi', sub: 'Mawar artificial burgundy dalam kendi', kat: 'artifisial', jenis: ['Mawar'], nuansa: ['merah', 'ungu'], momen: ['kantor', 'selamat'], harga: 175000, ukuran: false, stok: 7, foto: 'artifisial', fy: 0.42, detail: ['artifisialDekat'], isi: ['9 mawar artificial', 'Kendi keramik putih'], tahan: 'Bertahun-tahun, cukup dibersihkan dari debu', cerita: 'Untuk ruang yang jarang dapat cahaya atau pemilik yang sering bepergian.' }),
  p({ id: 'beruang-merah', nama: 'Beruang Merah', sub: 'Boneka beruang dan mawar flanel merah', kat: 'isi', jenis: ['Mawar'], nuansa: ['merah', 'putih'], momen: ['ulang-tahun', 'pasangan', 'wisuda'], harga: 225000, stok: 6, foto: 'beruangMerah', fx: 0.5, fy: 0.5, detail: ['beruangPink'], isi: ['5 boneka beruang kecil', 'Mawar flanel merah', 'Wrapping hitam'], tahan: 'Bertahun-tahun', cerita: 'Bunganya boleh habis, bonekanya tinggal.' }),
  p({ id: 'beruang-pink', nama: 'Beruang Pink', sub: 'Boneka beruang dan mawar flanel pink', kat: 'isi', jenis: ['Mawar'], nuansa: ['pink', 'putih'], momen: ['ulang-tahun', 'wisuda'], harga: 215000, stok: 6, foto: 'beruangPink', fx: 0.45, fy: 0.5, detail: ['beruangMerah'], isi: ['5 boneka beruang kecil', 'Mawar flanel pink', 'Wrapping putih'], tahan: 'Bertahun-tahun', cerita: 'Versi manis dari Beruang Merah.' }),
  p({ id: 'buket-kaleng', nama: 'Buket Minuman', sub: "Minuman kaleng di antara baby's breath kering", kat: 'isi', jenis: ["Baby's breath"], nuansa: ['krem', 'pink'], momen: ['ulang-tahun', 'wisuda', 'selamat'], harga: 145000, stok: 8, foto: 'kaleng', fy: 0.5, detail: ['babyPink'], isi: ['5 minuman kaleng', "Baby's breath kering", 'Wrapping krem'], tahan: 'Ikuti tanggal di kaleng, bunganya awet setahun', cerita: 'Bisa diganti snack kesukaannya. Tulis di catatan florist.' }),
  p({ id: 'standing-selamat', nama: 'Standing Selamat', sub: 'Rangkaian berdiri di rangka emas', kat: 'vas', jenis: ['Mawar', 'Campuran'], nuansa: ['pink', 'putih'], momen: ['selamat', 'kantor'], harga: 650000, hariIni: false, po: 2, ukuran: false, besar: true, stok: 3, foto: 'standing', fy: 0.38, detail: ['campur'], isi: ['Mawar dan lisianthus pink', 'Eucalyptus menjuntai', 'Rangka besi 150 cm, diambil kembali'], tahan: '3 sampai 4 hari di dalam ruangan', cerita: 'Dipasang oleh tim kami di lokasi. Papan nama pengirim sudah termasuk.' }),
  p({ id: 'karangan-duka', nama: 'Karangan Duka', sub: 'Karangan bundar hijau putih', kat: 'vas', jenis: ['Mawar', 'Campuran'], nuansa: ['putih'], momen: ['duka'], harga: 550000, ukuran: false, besar: true, stok: 4, foto: 'duka', fx: 0.5, fy: 0.5, detail: ['mawarPutihGelap'], isi: ['Anthurium hijau', 'Mawar putih', 'Pita nama pengirim'], tahan: '3 sampai 4 hari', cerita: 'Dikerjakan lebih dulu dari antrean lain. Teks pita kami kirimkan untuk dicek sebelum berangkat.' }),
  p({ id: 'vas-mawar-pink', nama: 'Vas Mawar Pink', sub: 'Dua lusin mawar dalam vas kaca', kat: 'vas', jenis: ['Mawar'], nuansa: ['pink'], momen: ['kantor', 'pasangan', 'selamat'], harga: 385000, ukuran: false, stok: 5, foto: 'mawarPinkVas', fy: 0.4, detail: ['mawarPink'], isi: ['24 mawar pink', 'Vas kaca bening'], tahan: '6 sampai 8 hari', cerita: 'Tinggal diletakkan. Untuk kantor, bisa diganti rutin tiap Senin.' }),
  p({ id: 'lily-meja', nama: 'Lily Meja', sub: 'Lily stargazer dan larkspur untuk meja', kat: 'vas', jenis: ['Lily', 'Campuran'], nuansa: ['pink', 'putih'], momen: ['kantor', 'selamat'], harga: 290000, ukuran: false, stok: 4, foto: 'lilyVas', fy: 0.6, detail: ['lilyGelap'], isi: ['3 lily stargazer', 'Larkspur', 'Hydrangea putih', 'Vas keramik'], tahan: '7 sampai 10 hari', cerita: 'Wanginya mengisi ruangan. Beri tahu kami kalau penerima punya kucing, lily beracun untuk mereka.' }),
];

export const ARTI = [
  { nama: 'Mawar', tiga: 'mawar', arti: 'Cinta dan hormat. Merah tua untuk yang sudah lama bersama, putih untuk awal atau perpisahan.', foto: 'mawarKebun', fy: 0.45, kunci: ['mawar', 'rose'] },
  { nama: 'Tulip', tiga: 'tulip', arti: 'Perasaan yang diakui terus terang. Putih sering dipakai untuk meminta maaf.', foto: 'tulipDekat', fy: 0.35, kunci: ['tulip'] },
  { nama: 'Lily', tiga: 'lily', arti: 'Ketulusan dan penghormatan. Banyak dipilih untuk orang tua dan guru.', foto: 'lilyGelap', fy: 0.45, kunci: ['lily', 'lili'] },
  { nama: 'Hydrangea', tiga: 'hydrangea', arti: 'Terima kasih yang besar, sekaligus permintaan untuk dimengerti.', foto: 'hydrangeaBiruDekat', fy: 0.4, kunci: ['hydrangea', 'hortensia'] },
  { nama: 'Anyelir', tiga: 'anyelir', arti: 'Kasih ibu dan kekaguman. Kelopaknya paling tahan lama.', foto: 'anyelirPeach', fx: 0.62, fy: 0.5, kunci: ['anyelir', 'carnation'] },
  { nama: "Baby's breath", tiga: 'baby', arti: 'Niat yang tulus dan hal kecil yang diingat selamanya.', foto: 'babyGelap', fy: 0.45, kunci: ['baby', 'breath', 'gypsophila'] },
];

// Contoh ongkir. Sembilan kecamatan Banda Aceh dan sekitar.
export const ONGKIR = [
  { id: 'syiah-kuala', nama: 'Syiah Kuala (Darussalam)', biaya: 8000 },
  { id: 'ulee-kareng', nama: 'Ulee Kareng', biaya: 12000 },
  { id: 'kuta-alam', nama: 'Kuta Alam', biaya: 15000 },
  { id: 'baiturrahman', nama: 'Baiturrahman', biaya: 18000 },
  { id: 'lueng-bata', nama: 'Lueng Bata', biaya: 18000 },
  { id: 'kuta-raja', nama: 'Kuta Raja', biaya: 20000 },
  { id: 'banda-raya', nama: 'Banda Raya', biaya: 22000 },
  { id: 'jaya-baru', nama: 'Jaya Baru', biaya: 22000 },
  { id: 'meuraxa', nama: 'Meuraxa', biaya: 25000 },
  { id: 'aceh-besar', nama: 'Aceh Besar terdekat (maks. 15 km)', biaya: 35000 },
];

export const SLOT = ['09.00–11.00', '11.00–13.00', '13.00–15.00', '15.00–17.00', '17.00–19.00', '19.00–21.00'];

export const PROMO_AWAL = [
  { kode: 'WISUDA10', jenis: 'persen', nilai: 10, min: 100000, aktif: true },
  { kode: 'KDBARU', jenis: 'rupiah', nilai: 15000, min: 120000, aktif: true },
  { kode: 'ANTARDEKAT', jenis: 'ongkir', nilai: 8000, min: 150000, aktif: true },
];

export const BAYAR = [
  { id: 'qris', nama: 'QRIS', teks: 'Semua bank dan e-wallet' },
  { id: 'va', nama: 'Virtual account', teks: 'BSI, BCA, Mandiri, BRI, BNI' },
  { id: 'ewallet', nama: 'E-wallet', teks: 'GoPay, OVO, DANA, ShopeePay' },
  { id: 'kartu', nama: 'Kartu kredit atau paylater', teks: 'Visa, Mastercard, Kredivo' },
];

export const STATUS = [
  { id: 'masuk', nama: 'Pesanan masuk', teks: 'Pembayaran diterima, pesanan masuk antrean.' },
  { id: 'konfirmasi', nama: 'Dikonfirmasi', teks: 'Florist sudah mengecek stok dan jadwal.' },
  { id: 'dirangkai', nama: 'Sedang dirangkai', teks: 'Bungamu sedang dikerjakan.' },
  { id: 'preview', nama: 'Foto hasil jadi', teks: 'Cek fotonya. Kurir berangkat setelah kamu setuju.' },
  { id: 'dikirim', nama: 'Dalam pengiriman', teks: 'Buket sedang menuju penerima.' },
  { id: 'selesai', nama: 'Selesai', teks: 'Buket sudah diterima.' },
];

export const FAQ = [
  { t: 'Kalau pesan sekarang, bisa sampai hari ini?', j: 'Bisa untuk produk bertanda "Bisa hari ini" selama pesanan masuk sebelum jam 15.00 WIB dan slotnya masih ada. Tulip, peoni, dan standing flower perlu pre-order 2 sampai 5 hari.' },
  { t: 'Bagaimana kalau bunganya sedang kosong?', j: 'Florist menghubungimu dulu dan menawarkan pengganti dengan warna dan nilai yang setara. Kami tidak mengganti bunga tanpa persetujuanmu. Kalau tidak cocok, dana kembali penuh.' },
  { t: 'Penerima bisa tahu harganya?', j: 'Tidak, kalau kamu menyalakan "Kirim sebagai kejutan" saat checkout. Nota di dalam paket hanya berisi nama buket dan pesan kartu. Nomormu juga bisa dirahasiakan.' },
  { t: 'Buket datang layu atau rusak, lalu bagaimana?', j: 'Kirim foto lewat halaman lacak pesanan paling lambat 3 jam setelah diterima. Pilihannya kirim ulang di hari yang sama atau dana kembali.' },
  { t: 'Boleh ganti jadwal atau batal?', j: 'Boleh, gratis, selama statusnya belum "Sedang dirangkai". Setelah itu bunga sudah dipotong, jadi hanya jadwal antar yang bisa digeser.' },
  { t: 'Bisa kirim foto referensi dari Instagram?', j: 'Bisa. Unggah fotonya di halaman Rancang buket atau kirim lewat WhatsApp, sebutkan budget, lalu florist membalas dengan versi yang bisa dibuat dari stok yang ada.' },
];
