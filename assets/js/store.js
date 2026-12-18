// Data kecil yang dipakai di banyak halaman: waktu WIB, harga, dan format.
// Situs ini tidak menyimpan pesanan. Pesanan dikirim langsung ke WhatsApp toko.
import { PRODUK, TOKO, UKURAN, TAMBAHAN } from './data.js';
import { lokal, bahasa } from './bahasa.js';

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
  try {
    localStorage.setItem(AWALAN + kunci, JSON.stringify(nilai));
  } catch {
    cadangan.set(kunci, nilai);
  }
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

/* Jam ambil yang masih bisa dipilih pada satu tanggal, per jam bulat. */
export function jamAmbil(tgl) {
  const kini = wib();
  let awal = TOKO.buka + 1;
  if (tgl === kini.tgl) {
    if (kini.jam >= TOKO.batasHariIni) return [];
    awal = Math.max(awal, kini.jam + TOKO.siapDalam + (kini.menit ? 1 : 0));
  }
  const jamJam = [];
  for (let j = awal; j < TOKO.tutup; j++) jamJam.push(`${String(j).padStart(2, '0')}.00`);
  return jamJam;
}

/* ---------- Produk ---------- */
export const produkAktif = () => PRODUK;
export const cariProduk = (id) => PRODUK.find((x) => x.id === id);

const bulat = (n) => Math.round(n / 5000) * 5000;
export function hargaUkuran(produk, ukuran) {
  if (!produk.ukuran) return produk.harga;
  const u = UKURAN.find((x) => x.id === ukuran) || UKURAN[0];
  return bulat(produk.harga * u.kali);
}
export const hargaTambahan = (ids = []) =>
  ids.reduce((t, id) => t + (TAMBAHAN.find((x) => x.id === id)?.harga || 0), 0);

/* ---------- Format ---------- */
export const rupiah = (n) => 'Rp' + Math.round(n).toLocaleString(lokal);
export const jam = (s) => (bahasa === 'en' ? s.replaceAll('.', ':') : s);
export const tglPanjang = (t) =>
  new Date(`${t}T12:00:00Z`).toLocaleDateString(lokal, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
export const tglPendek = (t) =>
  new Date(`${t}T12:00:00Z`).toLocaleDateString(lokal, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
