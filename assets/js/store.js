// Penyimpanan data. Versi ini memakai localStorage supaya situs bisa jalan di
// GitHub Pages tanpa server. Saat backend siap, cukup ganti isi ambil() dan simpan().
import { PRODUK, PROMO_AWAL, TOKO, SLOT, ONGKIR, UKURAN, TAMBAHAN, STATUS } from './data.js';
import { t, lokal, bahasa } from './bahasa.js';

const AWALAN = 'kdf.v1.';
const cadangan = new Map(); // dipakai kalau localStorage diblokir browser

export function ambil(kunci, bawaan) {
  try {
    const isi = localStorage.getItem(AWALAN + kunci);
    return isi === null ? bawaan : JSON.parse(isi);
  } catch {
    return cadangan.has(kunci) ? cadangan.get(kunci) : bawaan;
  }
}

export function simpan(kunci, nilai) {
  let ok = true;
  try {
    localStorage.setItem(AWALAN + kunci, JSON.stringify(nilai));
  } catch {
    cadangan.set(kunci, nilai);
    ok = false;
  }
  dispatchEvent(new CustomEvent('kdf:ubah', { detail: kunci }));
  return ok;
}

// Panggil fn saat data berubah, baik di tab ini maupun tab lain.
export function pantau(kunci, fn) {
  addEventListener('kdf:ubah', (e) => e.detail === kunci && fn());
  addEventListener('storage', (e) => e.key === AWALAN + kunci && fn());
}

/* ---------- Waktu, selalu WIB ---------- */
export function wib(d = new Date()) {
  const b = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hour12: false,
    }).formatToParts(d).map((x) => [x.type, x.value]),
  );
  return { tgl: `${b.year}-${b.month}-${b.day}`, jam: Number(b.hour) % 24, menit: Number(b.minute) };
}
export function tambahHari(tgl, n) {
  const d = new Date(`${tgl}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
export const tokoBuka = () => { const { jam } = wib(); return jam >= TOKO.buka && jam < TOKO.tutup; };
export const masihHariIni = () => wib().jam < TOKO.batasHariIni;

/* ---------- Produk ---------- */
export function produkAktif() {
  const ubah = ambil('produk', {});
  return PRODUK.map((x) => ({ ...x, aktif: true, ...ubah[x.id] }));
}
export const cariProduk = (id) => produkAktif().find((x) => x.id === id);
export function ubahProduk(id, isi) {
  const semua = ambil('produk', {});
  simpan('produk', { ...semua, [id]: { ...semua[id], ...isi } });
}

const bulat = (n) => Math.round(n / 5000) * 5000;
export function hargaUkuran(produk, ukuran) {
  if (!produk.ukuran) return produk.harga;
  const u = UKURAN.find((x) => x.id === ukuran) || UKURAN[0];
  return bulat(produk.harga * u.kali);
}
export const hargaTambahan = (ids = []) =>
  ids.reduce((t, id) => t + (TAMBAHAN.find((x) => x.id === id)?.harga || 0), 0);

/* ---------- Keranjang ---------- */
export const keranjang = () => ambil('keranjang', []);
export function tambahKeranjang(item) {
  simpan('keranjang', [...keranjang(), { uid: Math.random().toString(36).slice(2, 9), qty: 1, ...item }]);
}
export function ubahItem(uid, isi) {
  simpan('keranjang', keranjang().map((x) => (x.uid === uid ? { ...x, ...isi } : x)).filter((x) => x.qty > 0));
}
export const jumlahKeranjang = () => keranjang().reduce((t, x) => t + x.qty, 0);
export const subtotal = (items) => items.reduce((t, x) => t + x.harga * x.qty, 0);

/* ---------- Favorit ---------- */
export const favorit = () => ambil('favorit', []);
export function alihFavorit(id) {
  const f = favorit();
  const ada = f.includes(id);
  simpan('favorit', ada ? f.filter((x) => x !== id) : [...f, id]);
  return !ada;
}

/* ---------- Promo dan ongkir ---------- */
export const promo = () => ambil('promo', PROMO_AWAL);
export function cekPromo(kode, sub, zona) {
  const v = promo().find((x) => x.kode === kode.trim().toUpperCase() && x.aktif);
  if (!v) return { galat: 'Kode ini tidak ada atau sudah berakhir.' };
  if (sub < v.min) return { galat: t('Kode ini berlaku mulai belanja {x}.', { x: rupiah(v.min) }) };
  if (v.jenis === 'ongkir' && zona !== 'syiah-kuala') return { galat: 'Kode ini khusus pengiriman ke Syiah Kuala (Darussalam).' };
  return { promo: v };
}
export function teksPromo(v) {
  const x = v.jenis === 'persen' ? `${v.nilai}%` : rupiah(v.nilai);
  const min = rupiah(v.min);
  if (v.jenis === 'ongkir') return t('Gratis ongkir Darussalam, mulai belanja {min}', { min });
  return t('Potongan {x} untuk belanja mulai {min}', { x, min });
}
export function nilaiPromo(v, sub, ongkir) {
  if (!v) return 0;
  if (v.jenis === 'persen') return Math.round((sub * v.nilai) / 100);
  if (v.jenis === 'ongkir') return Math.min(v.nilai, ongkir);
  return Math.min(v.nilai, sub);
}
export function hitungOngkir(zona, items, metode) {
  if (metode === 'ambil') return 0;
  const dasar = ONGKIR.find((x) => x.id === zona)?.biaya ?? 0;
  const besar = items.some((x) => cariProduk(x.pid)?.besar || x.ukuran === 'XL');
  return dasar + (besar ? TOKO.biayaMobil : 0);
}

/* ---------- Slot ---------- */
export const kuota = () => ambil('kuota', {}); // { 'YYYY-MM-DD': { '0': 4 } } menimpa kuota bawaan
export function sisaSlot(tgl, i) {
  const batas = kuota()[tgl]?.[i] ?? TOKO.kuotaPerSlot;
  const terisi = pesanan().filter((o) => o.tgl === tgl && o.slot === i && o.status !== 'batal').length;
  return Math.max(0, batas - terisi);
}
export function slotTersedia(tgl, minHari = 0) {
  const kini = wib();
  const palingCepat = tambahHari(kini.tgl, minHari);
  return SLOT.map((nama, i) => {
    let sisa = sisaSlot(tgl, i);
    let alasan = sisa ? '' : 'Penuh';
    if (tgl < palingCepat) { sisa = 0; alasan = 'Belum bisa'; }
    if (tgl === kini.tgl) {
      const mulai = 9 + i * 2;
      if (kini.jam >= TOKO.batasHariIni) { sisa = 0; alasan = 'Tutup'; }
      else if (mulai < kini.jam + 2) { sisa = 0; alasan = 'Lewat'; }
    }
    return { i, nama: jam(nama), sisa, alasan };
  });
}

/* ---------- Pesanan ---------- */
export const pesanan = () => ambil('pesanan', []);
export const cariPesanan = (no) => pesanan().find((o) => o.no === String(no).trim().toUpperCase());
export function buatPesanan(isi) {
  const { tgl } = wib();
  const acak = Math.random().toString(36).slice(2, 5).toUpperCase();
  const o = { no: `KD-${tgl.slice(2).replaceAll('-', '')}-${acak}`, dibuat: Date.now(), status: 'bayar', log: {}, ...isi };
  simpan('pesanan', [o, ...pesanan()]);
  return o;
}
export function ubahPesanan(no, isi) {
  simpan('pesanan', pesanan().map((o) => (o.no === no ? { ...o, ...isi, log: { ...o.log, ...(isi.status ? { [isi.status]: Date.now() } : {}) } } : o)));
}
// Stok berkurang setelah dibayar dan kembali kalau pesanan dibatalkan.
export function geserStok(o, arah) {
  o.items.forEach((x) => {
    const p = cariProduk(x.pid);
    if (p) ubahProduk(p.id, { stok: Math.max(0, p.stok + arah * x.qty) });
  });
}
export const urutanStatus = (s) => STATUS.findIndex((x) => x.id === s);

/* ---------- Format ---------- */
export const rupiah = (n) => 'Rp' + Math.round(n).toLocaleString(lokal);
export const jam = (s) => (bahasa === 'en' ? s.replaceAll('.', ':') : s);
export const slotNama = (i) => jam(SLOT[i]);
export const tglPanjang = (t) =>
  new Date(`${t}T12:00:00Z`).toLocaleDateString(lokal, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
export const jamMenit = (ms) =>
  new Date(ms).toLocaleTimeString(lokal, { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' });
