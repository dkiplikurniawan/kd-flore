// Potongan antarmuka yang dipakai di banyak halaman.
import { FOTO, TOKO } from './data.js';
import * as S from './store.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const ikon = (n) => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;

/* ---------- Foto ----------
   CDN Unsplash mengirim AVIF/WebP dan ukuran yang pas untuk tiap layar. */
export function urlFoto(nama, { w = 800, ar = 0.8, fx = 0.5, fy = 0.5, z = 1, q = 68 } = {}) {
  const id = FOTO[nama] || nama;
  if (id.startsWith('data:')) return id;
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=focalpoint&fp-x=${fx}&fp-y=${fy}&fp-z=${z}&w=${w}&h=${Math.round(w / ar)}&q=${q}`;
}
export function foto(nama, { alt = '', sizes = '100vw', ar = 0.8, lebar = [320, 480, 720, 1080], cepat = false, kelas = '', ...o } = {}) {
  const set = lebar.map((w) => `${urlFoto(nama, { ...o, ar, w })} ${w}w`).join(', ');
  return `<img class="${kelas}" src="${urlFoto(nama, { ...o, ar, w: lebar[1] })}" srcset="${set}" sizes="${sizes}" width="${lebar[1]}" height="${Math.round(lebar[1] / ar)}" alt="${esc(alt)}" ${cepat ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

/* ---------- Kartu produk ---------- */
export function tanda(p) {
  if (p.stok < 1) return '<span class="tanda habis">Stok habis</span>';
  if (!p.hariIni) return `<span class="tanda">Pre-order ${p.po} hari</span>`;
  return S.masihHariIni() ? '<span class="tanda bisa">Bisa hari ini</span>' : '<span class="tanda">Bisa besok</span>';
}
export function kartuProduk(p, { sizes = '(min-width:1100px) 25vw, (min-width:700px) 33vw, 50vw', cepat = false } = {}) {
  const suka = S.favorit().includes(p.id);
  return `<article class="kartu">
    <a class="kartu-foto" href="produk.html?id=${p.id}">${foto(p.foto, { alt: p.sub, sizes, fx: p.fx, fy: p.fy, z: p.z, cepat })}</a>
    <button class="suka" data-suka="${p.id}" aria-pressed="${suka}" aria-label="Simpan ${esc(p.nama)} ke favorit">${ikon('hati')}</button>
    <h3><a href="produk.html?id=${p.id}">${esc(p.nama)}</a></h3>
    <p class="kartu-sub">${esc(p.sub)}</p>
    <p class="kartu-kaki"><span>${p.ukuran ? 'Mulai ' : ''}${S.rupiah(p.harga)}</span>${tanda(p)}</p>
  </article>`;
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-suka]');
  if (!b) return;
  const aktif = S.alihFavorit(b.dataset.suka);
  $$(`[data-suka="${b.dataset.suka}"]`).forEach((x) => x.setAttribute('aria-pressed', aktif));
  kabar(aktif ? 'Disimpan ke favorit' : 'Dihapus dari favorit');
});

/* ---------- Pemberitahuan singkat ---------- */
let timer;
export function kabar(teks, tautan) {
  let el = $('#kabar');
  if (!el) {
    el = document.createElement('div');
    el.id = 'kabar';
    el.setAttribute('role', 'status');
    document.body.append(el);
  }
  el.innerHTML = `<span>${esc(teks)}</span>${tautan ? `<a href="${tautan.ke}">${esc(tautan.teks)}</a>` : ''}`;
  requestAnimationFrame(() => el.classList.add('muncul'));
  clearTimeout(timer);
  timer = setTimeout(() => el.classList.remove('muncul'), 3600);
}

/* ---------- WhatsApp ---------- */
export const wa = (teks) => `https://wa.me/${TOKO.whatsapp}?text=${encodeURIComponent(teks)}`;

/* ---------- Unggah gambar: dikecilkan dulu di perangkat ---------- */
export async function kecilkan(file, maks = 900) {
  if (!file?.type.startsWith('image/')) throw new Error('Pilih file gambar, misalnya JPG atau PNG.');
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const k = Math.min(1, maks / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k);
    c.height = Math.round(img.naturalHeight * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.72);
  } catch {
    throw new Error('Gambar ini tidak bisa dibaca. Coba simpan ulang sebagai JPG.');
  } finally {
    URL.revokeObjectURL(url);
  }
}

/* ---------- Ringkasan satu item ---------- */
export function rincianItem(x) {
  const b = [];
  if (x.ukuran) b.push(`Ukuran ${x.ukuran}`);
  if (x.wrap) b.push(`kertas ${x.wrap.toLowerCase()}`);
  if (x.pita) b.push(`pita ${x.pita.toLowerCase()}`);
  if (x.tambahanNama?.length) b.push(`tambah ${x.tambahanNama.join(', ').toLowerCase()}`);
  return b.join(', ');
}

/* ---------- Angka di kepala halaman dan chat ---------- */
function hitungKepala() {
  const n = S.jumlahKeranjang();
  $$('[data-jumlah]').forEach((el) => { el.textContent = n; el.hidden = !n; });
}
hitungKepala();
S.pantau('keranjang', hitungKepala);

$$('[data-buka-toko]').forEach((el) => {
  el.textContent = S.tokoBuka() ? `Buka sampai ${TOKO.tutup}.00 WIB` : `Tutup, buka lagi ${String(TOKO.buka).padStart(2, '0')}.00 WIB`;
  el.classList.toggle('buka', S.tokoBuka());
});

// Modul chat baru diunduh saat dibuka, jadi tidak membebani halaman.
export async function bukaChat(isi) {
  const m = await import('./chat.js');
  m.buka(isi);
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-chat]');
  if (b) { e.preventDefault(); bukaChat(b.dataset.chat || undefined); }
});
