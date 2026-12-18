// Potongan antarmuka yang dipakai di banyak halaman.
import { FOTO, TOKO } from './data.js';
import * as S from './store.js';
import { t, bahasa } from './bahasa.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const ikon = (n) => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;

/* ---------- Foto ----------
   CDN Unsplash mengirim AVIF/WebP dan ukuran yang pas untuk tiap layar. */
const lebarLokal = (id) => (id.endsWith('-dekat') ? [320, 480] : [320, 480, 720]);
export function urlFoto(nama, { w = 800, ar = 0.8, fx = 0.5, fy = 0.5, z = 1, q = 68 } = {}) {
  const id = FOTO[nama] || nama;
  if (id.startsWith('data:')) return id;
  if (id.startsWith('assets/')) return `${id}-${lebarLokal(id).find((x) => x >= w) || lebarLokal(id).at(-1)}.webp`;
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=focalpoint&fp-x=${fx}&fp-y=${fy}&fp-z=${z}&w=${w}&h=${Math.round(w / ar)}&q=${q}`;
}
export function foto(nama, { alt = '', sizes = '100vw', ar = 0.8, lebar = [320, 480, 720, 1080], cepat = false, kelas = '', ...o } = {}) {
  const lokal = (FOTO[nama] || nama).startsWith('assets/');
  if (lokal) lebar = lebarLokal(FOTO[nama] || nama);
  const gaya = lokal ? ` style="aspect-ratio:${ar};object-fit:cover;object-position:${(o.fx ?? 0.5) * 100}% ${(o.fy ?? 0.5) * 100}%"` : '';
  const set = lebar.map((w) => `${urlFoto(nama, { ...o, ar, w })} ${w}w`).join(', ');
  return `<img class="${kelas}" src="${urlFoto(nama, { ...o, ar, w: lebar[1] })}" srcset="${set}" sizes="${sizes}" width="${lebar[1]}" height="${Math.round(lebar[1] / ar)}"${gaya} alt="${esc(alt)}" ${cepat ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

/* ---------- Kartu produk ---------- */
export function tanda(p) {
  if (p.stok < 1) return '<span class="tanda habis">Stok habis</span>';
  if (!p.hariIni) return `<span class="tanda">${t('Pre-order {n} hari', { n: p.po })}</span>`;
  return S.masihHariIni() ? '<span class="tanda bisa">Bisa hari ini</span>' : '<span class="tanda">Bisa besok</span>';
}
export function kartuProduk(p, { sizes = '(min-width:1100px) 25vw, (min-width:700px) 33vw, 50vw', cepat = false } = {}) {
  return `<article class="kartu">
    <a class="kartu-foto" href="produk.html?id=${p.id}">${foto(p.foto, { alt: p.sub, sizes, fx: p.fx, fy: p.fy, z: p.z, cepat })}</a>
    <h3><a href="produk.html?id=${p.id}">${esc(p.nama)}</a></h3>
    <p class="kartu-sub">${esc(p.sub)}</p>
    <p class="kartu-kaki"><span>${p.ukuran ? t('Mulai {x}', { x: S.rupiah(p.harga) }) : S.rupiah(p.harga)}</span>${tanda(p)}</p>
  </article>`;
}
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

$$('[data-buka-toko]').forEach((el) => {
  el.textContent = S.tokoBuka() ? t('Buka sampai {j} WIB', { j: S.jam(`${TOKO.tutup}.00`) }) : t('Tutup, buka lagi {j} WIB', { j: S.jam(`${String(TOKO.buka).padStart(2, '0')}.00`) });
  el.classList.toggle('buka', S.tokoBuka());
});

/* ---------- Tombol chat: langsung ke WhatsApp toko ----------
   data-chat=""            pertanyaan umum
   data-chat="produk:id"   menyertakan nama, harga, dan tautan buket */
function pesanChat(isi = '') {
  const [jenis, nilai] = isi.split(':');
  const p = jenis === 'produk' && S.cariProduk(nilai);
  if (p) return `${t('Halo K&D Floré, saya tertarik dengan {x} ({harga}). Apakah masih tersedia?', { x: t(p.nama), harga: S.rupiah(p.harga) })}\n${location.origin}${location.pathname}?id=${p.id}`;
  return t('Halo K&D Floré, saya mau tanya soal buket.');
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-chat]');
  if (!b) return;
  e.preventDefault();
  open(wa(pesanChat(b.dataset.chat)), '_blank', 'noopener');
});

/* ---------- Ganti bahasa ---------- */
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-bahasa]')) return;
  S.simpan('bahasa', bahasa === 'en' ? 'id' : 'en');
  const u = new URL(location.href);
  u.searchParams.delete('lang');
  location.replace(u);
});
